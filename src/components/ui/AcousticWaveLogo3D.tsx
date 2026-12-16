"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type AcousticWaveLogo3DProps = {
  className?: string;
  size?: number;
};

export default function AcousticWaveLogo3D({ className = "size-7", size = 32 }: AcousticWaveLogo3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 10);
    camera.position.set(0, 0, 3.4);

    const getVarColor = (name: string, fallback: number) => {
      if (typeof window === "undefined") return new THREE.Color(fallback);
      const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return val ? new THREE.Color(val) : new THREE.Color(fallback);
    };

    const accentColor = getVarColor("--glass-glow", 0x127bf2);
    const midColor = getVarColor("--glow-mid", 0x0055c4);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(3, 4, 5);
    const dirLight2 = new THREE.DirectionalLight(accentColor, 1.8);
    dirLight2.position.set(-3, -2, 2);
    const pointLight = new THREE.PointLight(midColor, 2.5, 6);
    pointLight.position.set(0, 0, 2);

    scene.add(ambientLight, dirLight1, dirLight2, pointLight);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Bevelled Hexagon Geometry
    const createHexGeo = (radius: number, depth: number, bevel: number) => {
      const shape = new THREE.Shape();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 6; // Pointy topped
        const x = radius * Math.cos(a);
        const y = radius * Math.sin(a);
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }
      shape.closePath();

      const geom = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.75,
        bevelSegments: 3,
        curveSegments: 1,
      });
      geom.center();
      return geom;
    };

    const hexGeo = createHexGeo(0.2, 0.08, 0.022);

    // Materials based on ref-1.jpg (Blue, Dark Charcoal, Crimson Red)
    const blueMat = new THREE.MeshPhysicalMaterial({
      color: 0x127bf2,
      roughness: 0.28,
      metalness: 0.2,
      clearcoat: 0.6,
      clearcoatRoughness: 0.1,
      reflectivity: 0.8,
    });

    const charcoalMat = new THREE.MeshStandardMaterial({
      color: 0x272c36,
      roughness: 0.5,
      metalness: 0.25,
    });

    const redMat = new THREE.MeshPhysicalMaterial({
      color: 0xd91438,
      roughness: 0.3,
      metalness: 0.2,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1,
    });

    // 15 Hexagonal panel positions derived from acoustic panel wall photo
    const layout = [
      // Left cluster
      { x: -1.35, y: 0.42, z: 0.04, mat: blueMat },
      { x: -1.35, y: -0.42, z: 0.02, mat: blueMat },
      { x: -0.88, y: 0.0, z: 0.07, mat: charcoalMat },

      // Center bridge
      { x: -0.41, y: -0.32, z: 0.09, mat: redMat },
      { x: -0.41, y: 0.38, z: 0.03, mat: blueMat },
      { x: 0.06, y: 0.06, z: 0.05, mat: charcoalMat },
      { x: 0.28, y: -0.48, z: 0.04, mat: blueMat },

      // Right cluster & branches
      { x: 0.53, y: 0.18, z: 0.06, mat: charcoalMat },
      { x: 0.76, y: 0.62, z: 0.02, mat: blueMat },
      { x: 0.82, y: -0.62, z: 0.04, mat: charcoalMat },
      { x: 1.0, y: -0.14, z: 0.08, mat: redMat },
      { x: 1.23, y: 0.38, z: 0.05, mat: blueMat },
      { x: 1.29, y: -0.4, z: 0.03, mat: blueMat },
      { x: 1.54, y: 0.82, z: 0.06, mat: charcoalMat },
      { x: 1.6, y: -0.68, z: 0.02, mat: charcoalMat },
    ];

    const hexMeshes: { mesh: THREE.Mesh; origX: number; origY: number; origZ: number }[] = [];
    const hexGroup = new THREE.Group();

    layout.forEach(({ x, y, z, mat }) => {
      const mesh = new THREE.Mesh(hexGeo, mat);
      mesh.position.set(x, y, z);
      hexMeshes.push({ mesh, origX: x, origY: y, origZ: z });
      hexGroup.add(mesh);
    });

    // Center layout group
    const box = new THREE.Box3().setFromObject(hexGroup);
    const center = new THREE.Vector3();
    box.getCenter(center);
    hexGroup.position.sub(center);

    // Scale to fit canvas
    const fitScale = 0.62;
    hexGroup.scale.setScalar(fitScale);

    mainGroup.add(hexGroup);
    mainGroup.rotation.set(0.15, -0.25, 0.05);

    let rafId = 0;
    let isHovered = false;

    const parentLink = canvas.closest("a");
    const onMouseEnter = () => {
      isHovered = true;
    };
    const onMouseLeave = () => {
      isHovered = false;
    };

    if (parentLink) {
      parentLink.addEventListener("mouseenter", onMouseEnter);
      parentLink.addEventListener("mouseleave", onMouseLeave);
    }

    let clock = 0;
    let expandFactor = 0;

    const render = () => {
      if (!reduced) clock += 0.016 * (isHovered ? 2.0 : 1.0);

      const targetExpand = isHovered ? 0.25 : 0;
      expandFactor += (targetExpand - expandFactor) * 0.08;

      hexMeshes.forEach(({ mesh, origX, origY, origZ }, idx) => {
        const wave = Math.sin(clock * 2.5 + idx * 0.5) * 0.03;
        const radialX = origX * (1 + expandFactor);
        const radialY = origY * (1 + expandFactor);

        mesh.position.x = radialX;
        mesh.position.y = radialY;
        mesh.position.z = origZ + wave + expandFactor * 0.15;
        mesh.rotation.z = Math.sin(clock * 1.5 + idx) * 0.05 * expandFactor;
      });

      mainGroup.rotation.y += (isHovered ? 0.6 : 0.25) * 0.01;
      mainGroup.rotation.x = Math.sin(clock * 0.8) * 0.08 + 0.12;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      if (parentLink) {
        parentLink.removeEventListener("mouseenter", onMouseEnter);
        parentLink.removeEventListener("mouseleave", onMouseLeave);
      }
      hexGeo.dispose();
      blueMat.dispose();
      charcoalMat.dispose();
      redMat.dispose();
      renderer.dispose();
    };
  }, [size]);

  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        aria-label="3D Hexagonal Acoustic Panel Logo"
        role="img"
        className="size-full object-contain"
      />
    </span>
  );
}
