import * as THREE from "three";

export type FacetBuilt = {
  object: THREE.Group;
  parts: THREE.Group[];
  tick: (t: number, burst: number) => void;
};

const fly = (child: THREE.Object3D) => {
  const g = new THREE.Group();
  g.add(child);
  return g;
};

export type FacetShapeDef = {
  id: string;
  label: string;
  alt: string;
  industries: string[];
  model?: string;
  build?: (glass: THREE.Material, core: THREE.Material) => FacetBuilt;
};

export const FACET_SIZE = 3.6;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const window01 = (t: number, period: number, start: number, dur: number) => ease(clamp((((t % period) + period) % period - start) / dur));
const bump = (p: number) => Math.sin(Math.PI * p);

const normalise = (inner: THREE.Group) => {
  const box = new THREE.Box3().setFromObject(inner);
  inner.position.sub(box.getCenter(new THREE.Vector3()));
  let r = 0;
  const v = new THREE.Vector3();
  inner.updateMatrixWorld(true);
  inner.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) r = Math.max(r, v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld).length());
  });
  const outer = new THREE.Group();
  outer.add(inner);
  outer.scale.setScalar(FACET_SIZE / 2 / (r || 1));
  return outer;
};

const lathe = (points: [number, number][], segments: number) => {
  const geo = new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    segments,
  ).toNonIndexed();
  geo.computeVertexNormals();
  return geo;
};

const pill = (glass: THREE.Material, core: THREE.Material): FacetBuilt => {
  const g = new THREE.Group();
  const profile: [number, number][] = [[0.001, 0], [0.6, 0], [0.6, 0.62]];
  for (let k = 1; k <= 20; k++) {
    const a = (k / 20) * (Math.PI / 2);
    profile.push([Math.max(0.001, 0.6 * Math.cos(a)), 0.62 + 0.6 * Math.sin(a)]);
  }
  const geo = lathe(profile, 72);
  const top = new THREE.Mesh(geo, glass);
  const bottom = new THREE.Mesh(geo, glass);
  bottom.rotation.z = Math.PI;
  const beads = new THREE.Group();
  const seeds: [number, number, number, number][] = [
    [0, 0.3, 0, 0.17],
    [0.16, -0.18, 0.08, 0.13],
    [-0.14, -0.02, -0.12, 0.11],
  ];
  for (const [x, y, z, r] of seeds) {
    const bead = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), core);
    bead.position.set(x, y, z);
    beads.add(bead);
  }
  const parts = [fly(top), fly(bottom)];
  g.add(...parts, beads);
  g.rotation.z = 0.75;
  const object = normalise(g);
  return {
    object,
    parts,
    tick: (t, b) => {
      const s = Math.max(bump(window01(t, 4.4, 0, 2.2)), b);
      top.position.y = s * 0.3;
      bottom.position.y = -s * 0.3;
      top.rotation.x = s * 0.16;
      bottom.rotation.x = -s * 0.16;
      beads.rotation.y = t * 0.7;
      beads.scale.setScalar(0.85 + s * 0.35);
    },
  };
};

const ring = (glass: THREE.Material, core: THREE.Material): FacetBuilt => {
  const g = new THREE.Group();
  const N = 8;
  const ri = 0.66;
  const ro = 1;
  const h = Math.PI / N - 0.025;
  const pts: THREE.Vector2[] = [];
  for (let k = 0; k <= 10; k++) {
    const a = -h + (2 * h * k) / 10;
    pts.push(new THREE.Vector2(ro * Math.cos(a), ro * Math.sin(a)));
  }
  for (let k = 10; k >= 0; k--) {
    const a = -h + (2 * h * k) / 10;
    pts.push(new THREE.Vector2(ri * Math.cos(a), ri * Math.sin(a)));
  }
  const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.3, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 3, curveSegments: 16 });
  geo.computeBoundingBox();
  const c = new THREE.Vector3();
  geo.boundingBox?.getCenter(c);
  geo.translate(-c.x, 0, -c.z);
  const parts: THREE.Group[] = [];
  const segs = Array.from({ length: N }, (_, i) => {
    const pivot = new THREE.Group();
    pivot.rotation.z = ((i + 0.5) * 2 * Math.PI) / N;
    const seg = new THREE.Group();
    seg.position.x = c.x;
    seg.add(new THREE.Mesh(geo, glass));
    pivot.add(seg);
    const part = fly(pivot);
    parts.push(part);
    g.add(part);
    return seg;
  });
  const heart = new THREE.Mesh(new THREE.TorusGeometry(c.x, 0.055, 16, 96), core);
  g.add(heart);
  g.rotation.set(-0.95, 0, 0.25);
  const object = normalise(g);
  return {
    object,
    parts,
    tick: (t, b) => {
      segs.forEach((seg, i) => {
        const n = Math.floor(t / 6);
        const p = window01(t, 6, i * 0.2, 1);
        seg.rotation.x = (n + p) * Math.PI + b * (Math.PI / 2) * (i % 2 ? 1 : -1);
        seg.position.x = c.x + bump(p) * 0.12 + b * 0.34;
        seg.position.z = bump(p) * 0.1;
      });
      heart.scale.setScalar(1 + b * 0.05);
    },
  };
};

const acousticDiscPanel = (glass: THREE.Material, core: THREE.Material): FacetBuilt => {
  const g = new THREE.Group();
  const parts: THREE.Group[] = [];

  const discRadius = 1.35;
  const discDepth = 0.22;

  const profile: [number, number][] = [
    [0.001, -discDepth / 2],
    [discRadius - 0.08, -discDepth / 2],
    [discRadius, -discDepth / 4],
    [discRadius, discDepth / 4],
    [discRadius - 0.08, discDepth / 2],
    [0.001, discDepth / 2],
  ];

  const purpleFeltMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#6c3ba9"),
    roughness: 0.75,
    metalness: 0.1,
  });

  const discGeo = lathe(profile, 64);
  const discMesh = new THREE.Mesh(discGeo, purpleFeltMat);

  const innerCoreGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.04, 64);
  const innerCoreMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#4a2278"),
    roughness: 0.85,
    metalness: 0.05,
  });
  const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
  innerCore.rotation.x = Math.PI / 2;
  innerCore.position.z = discDepth / 2 + 0.01;

  const nodeGeo = new THREE.IcosahedronGeometry(0.28, 3);
  const nodeMesh = new THREE.Mesh(nodeGeo, core);
  nodeMesh.position.z = discDepth / 2 + 0.15;

  const soundRings: THREE.Mesh[] = [];
  const ringRadii = [1.65, 2.05, 2.45];

  ringRadii.forEach((r, idx) => {
    const ringGeo = new THREE.TorusGeometry(r, 0.045, 16, 64);
    const ringMesh = new THREE.Mesh(ringGeo, glass);
    ringMesh.position.z = (idx - 1) * 0.08;
    soundRings.push(ringMesh);
    const part = fly(ringMesh);
    parts.push(part);
    g.add(part);
  });

  const panelGroup = new THREE.Group();
  panelGroup.add(discMesh, innerCore, nodeMesh);
  const panelPart = fly(panelGroup);
  parts.push(panelPart);
  g.add(panelPart);

  g.rotation.set(0.2, -0.4, 0.1);

  const object = normalise(g);

  return {
    object,
    parts,
    tick: (t, b) => {
      panelGroup.rotation.z = Math.sin(t * 0.8) * 0.15;
      panelGroup.scale.setScalar(1 + b * 0.12);

      const pulse = Math.sin(t * 3) * 0.08 + b * 0.2;
      nodeMesh.scale.setScalar(1 + pulse);

      soundRings.forEach((ringMesh, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        ringMesh.rotation.z = t * 0.4 * dir;
        ringMesh.scale.setScalar(1 + b * (0.15 + idx * 0.1) + Math.sin(t * 2.5 + idx) * 0.05);
      });
    },
  };
};

const acousticWave = (glass: THREE.Material, core: THREE.Material): FacetBuilt => {
  const g = new THREE.Group();
  const parts: THREE.Group[] = [];

  const coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35, 3), core);
  const coreInnerRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.045, 16, 48), core);
  const coreGroup = new THREE.Group();
  coreGroup.add(coreMesh, coreInnerRing);
  g.add(coreGroup);

  const ringAngles = [0, Math.PI / 4, -Math.PI / 4];
  const ringRadii = [0.85, 1.25, 1.65];
  const waveRings: THREE.Mesh[] = [];

  ringRadii.forEach((radius, idx) => {
    const ringGeo = new THREE.TorusGeometry(radius, 0.065, 16, 64);
    const ringMesh = new THREE.Mesh(ringGeo, glass);
    ringMesh.rotation.x = Math.PI / 2 + ringAngles[idx] * 0.4;
    ringMesh.rotation.y = ringAngles[idx];
    waveRings.push(ringMesh);
    const part = fly(ringMesh);
    parts.push(part);
    g.add(part);
  });

  const barGroup = new THREE.Group();
  const barMeshes: THREE.Mesh[] = [];
  const barCount = 9;
  const barWidth = 0.08;
  const barDepth = 0.08;

  for (let i = 0; i < barCount; i++) {
    const norm = (i / (barCount - 1)) * 2 - 1;
    const baseHeight = 0.4 + 0.65 * Math.cos(norm * Math.PI * 0.7);
    const geo = new THREE.BoxGeometry(barWidth, baseHeight, barDepth);
    const mesh = new THREE.Mesh(geo, glass);
    mesh.position.x = norm * 1.5;
    mesh.userData = { norm, baseHeight, index: i };
    barMeshes.push(mesh);
    barGroup.add(mesh);
  }
  const barPart = fly(barGroup);
  parts.push(barPart);
  g.add(barPart);

  const object = normalise(g);

  return {
    object,
    parts,
    tick: (t, b) => {
      const pulse = Math.sin(t * 3.5) * 0.08 + b * 0.25;
      coreGroup.scale.setScalar(1 + pulse);
      coreInnerRing.rotation.z = t * 0.8;

      waveRings.forEach((ringMesh, idx) => {
        const speed = (idx % 2 === 0 ? 1 : -1) * (0.3 + idx * 0.12);
        ringMesh.rotation.z = t * speed;
        ringMesh.scale.setScalar(1 + b * (0.15 + idx * 0.12));
      });

      barMeshes.forEach((bar) => {
        const { norm, baseHeight, index } = bar.userData;
        const wave = Math.sin(t * 4 + index * 0.6) * 0.25;
        const currentH = baseHeight * (1 + wave * 0.4) + b * 0.3;
        bar.scale.y = currentH / baseHeight;
        bar.position.z = Math.sin(t * 2 + norm * 2) * 0.1 + b * 0.2;
      });
    },
  };
};

export const FACET_SHAPES: Record<string, FacetShapeDef> = {
  acousticDiscPanel: {
    id: "acousticDiscPanel",
    label: "Circular Acoustic Panel",
    alt: "A 3D circular purple velvet acoustic panel with concentric glass sound rings and glowing sound core node.",
    industries: ["acoustic", "soundproofing", "audio", "studio", "panels"],
    build: acousticDiscPanel,
  },
  acousticWave: {
    id: "acousticWave",
    label: "Acoustic Wave",
    alt: "A 3D acoustic wave logo with concentric glass sound rings, glowing core node, and frequency equalizer bars. Hover or tap to expand.",
    industries: ["acoustic", "soundproofing", "audio", "music", "studio", "engineering"],
    build: acousticWave,
  },
  cube: {
    id: "cube",
    label: "Cube",
    alt: "A glass puzzle cube. Hover or tap to pull it apart.",
    model: "https://storage.googleapis.com/webild/default/models/cube-glass/model.303a71eab394.glb",
    industries: ["design studios", "creative agencies", "product design", "homeware", "consulting", "galleries", "museums", "events", "architecture", "real estate", "construction", "interior design", "furniture", "legal", "professional services", "recruitment", "hospitality", "hotels", "any business"],
  },
  pill: {
    id: "pill",
    label: "Pill",
    alt: "A glass capsule that splits in two to show a glowing core, then closes. Hover or tap to open it.",
    industries: ["skincare", "supplements", "biotech", "wellness", "perfume", "beauty"],
    build: pill,
  },
  ring: {
    id: "ring",
    label: "Ring",
    alt: "A ring of eight bevelled glass blocks that flip one after another around a glowing core. Hover or tap to open it.",
    industries: ["jewellery", "luxury retail", "fashion", "watches", "saas", "software", "platforms", "integrations", "ai", "partnerships", "fintech", "data", "research", "energy", "web3"],
    build: ring,
  },
};
