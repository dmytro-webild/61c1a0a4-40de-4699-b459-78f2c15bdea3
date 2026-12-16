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

const createWavyBaffleSlatGeo = (
  width: number,
  height: number,
  depth: number,
  amplitude: number,
  frequency: number,
  phase: number
) => {
  const shape = new THREE.Shape();
  const segments = 48;
  const halfW = width / 2;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = -halfW + t * width;
    const wave = Math.sin(t * Math.PI * frequency + phase) * amplitude + Math.cos(t * Math.PI * 1.5 + phase * 0.7) * (amplitude * 0.3);
    const y = height / 2 + wave;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  const endT = 1;
  const endWave = Math.sin(endT * Math.PI * frequency + phase) * amplitude + Math.cos(endT * Math.PI * 1.5 + phase * 0.7) * (amplitude * 0.3);
  shape.lineTo(halfW, -height / 2 + endWave);

  for (let i = segments; i >= 0; i--) {
    const t = i / segments;
    const x = -halfW + t * width;
    const wave = Math.sin(t * Math.PI * frequency + phase) * amplitude + Math.cos(t * Math.PI * 1.5 + phase * 0.7) * (amplitude * 0.3);
    const y = -height / 2 + wave;
    shape.lineTo(x, y);
  }

  const startWave = Math.sin(phase) * amplitude + Math.cos(phase * 0.7) * (amplitude * 0.3);
  shape.lineTo(-halfW, height / 2 + startWave);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 32,
  });
  geom.center();
  return geom;
};

const createBaffleFrameGeo = (w: number, h: number, border: number, depth: number, radius: number) => {
  const outerShape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const r = radius;

  outerShape.moveTo(-hw + r, -hh);
  outerShape.lineTo(hw - r, -hh);
  outerShape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  outerShape.lineTo(hw, hh - r);
  outerShape.quadraticCurveTo(hw, hh, hw - r, hh);
  outerShape.lineTo(-hw + r, hh);
  outerShape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  outerShape.lineTo(-hw, -hh + r);
  outerShape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const innerPath = new THREE.Path();
  const ihw = hw - border;
  const ihh = hh - border;
  const ir = Math.max(0.01, r - border * 0.5);

  innerPath.moveTo(-ihw + ir, -ihh);
  innerPath.lineTo(ihw - ir, -ihh);
  innerPath.quadraticCurveTo(ihw, -ihh, ihw, -ihh + ir);
  innerPath.lineTo(ihw, ihh - ir);
  innerPath.quadraticCurveTo(ihw, ihh, ihw - ir, ihh);
  innerPath.lineTo(-ihw + ir, ihh);
  innerPath.quadraticCurveTo(-ihw, ihh, -ihw, ihh - ir);
  innerPath.lineTo(-ihw, -ihh + ir);
  innerPath.quadraticCurveTo(-ihw, -ihh, -ihw + ir, -ihh);

  outerShape.holes.push(innerPath);

  const geom = new THREE.ExtrudeGeometry(outerShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  geom.center();
  return geom;
};

const acousticWave = (glass: THREE.Material): FacetBuilt => {
  const g = new THREE.Group();
  const parts: THREE.Group[] = [];

  const oakMat1 = glass.clone() as THREE.MeshPhysicalMaterial;
  oakMat1.color = new THREE.Color(0xdfb78c);
  oakMat1.roughness = 0.35;
  oakMat1.metalness = 0.08;
  oakMat1.clearcoat = 0.45;

  const oakMat2 = glass.clone() as THREE.MeshPhysicalMaterial;
  oakMat2.color = new THREE.Color(0xe6c59d);
  oakMat2.roughness = 0.32;
  oakMat2.metalness = 0.06;
  oakMat2.clearcoat = 0.5;

  const teakMat = glass.clone() as THREE.MeshPhysicalMaterial;
  teakMat.color = new THREE.Color(0xcf9b67);
  teakMat.roughness = 0.4;
  teakMat.metalness = 0.1;
  teakMat.clearcoat = 0.35;

  const frameMat = glass.clone() as THREE.MeshStandardMaterial;
  frameMat.color = new THREE.Color(0xf3f5f8);
  frameMat.roughness = 0.25;

  const frameGeo = createBaffleFrameGeo(3.4, 2.1, 0.2, 0.25, 0.45);
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.position.z = -0.06;
  const framePart = fly(frameMesh);
  parts.push(framePart);
  g.add(framePart);

  const slatCount = 9;
  const slatWidth = 2.95;
  const slatHeight = 0.12;
  const slatDepth = 0.28;
  const slatSpacing = 1.65 / (slatCount - 1);
  const startY = 0.82;

  const woodMats = [oakMat1, oakMat2, teakMat];
  const slatData: { mesh: THREE.Mesh; origY: number; origZ: number; phase: number; index: number }[] = [];

  for (let i = 0; i < slatCount; i++) {
    const phase = i * 0.48;
    const slatGeo = createWavyBaffleSlatGeo(slatWidth, slatHeight, slatDepth, 0.15, 2.2, phase);
    const mat = woodMats[i % woodMats.length];
    const mesh = new THREE.Mesh(slatGeo, mat);

    const y = startY - i * slatSpacing;
    const z = 0.05 + Math.sin(i * 0.7) * 0.03;
    mesh.position.set(0, y, z);

    slatData.push({ mesh, origY: y, origZ: z, phase, index: i });
    const part = fly(mesh);
    parts.push(part);
    g.add(part);
  }

  const object = normalise(g);

  return {
    object,
    parts,
    tick: (t, b) => {
      slatData.forEach(({ mesh, origY, origZ, phase, index }) => {
        const wave = Math.sin(t * 2.2 + phase) * (0.04 + b * 0.08);
        const flyZ = b * 0.45 * (index % 2 === 0 ? 1 : -1);
        mesh.position.y = origY + Math.sin(t * 1.5 + index) * 0.02 + b * 0.1 * (index - slatCount / 2);
        mesh.position.z = origZ + wave + flyZ;
        mesh.rotation.x = Math.sin(t * 1.4 + phase) * 0.04 + b * 0.2;
      });
      frameMesh.position.z = -0.06 - b * 0.4;
    },
  };
};

export const FACET_SHAPES: Record<string, FacetShapeDef> = {
  acousticWave: {
    id: "acousticWave",
    label: "3D Wavy Acoustic Panel Logo",
    alt: "A 3D wavy acoustic panel ceiling installation with undulating wooden baffles in a modern architectural frame. Hover or tap to expand.",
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
