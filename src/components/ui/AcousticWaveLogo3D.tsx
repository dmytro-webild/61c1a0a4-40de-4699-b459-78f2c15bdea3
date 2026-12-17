"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type AcousticWaveLogo3DProps = {
  className?: string;
  size?: number;
  showText?: boolean;
  textClassName?: string;
};

export default function AcousticWaveLogo3D({
  className = "",
  size = 32,
  showText = false,
  textClassName = "text-[length:var(--text-small)] font-bold tracking-wider uppercase text-foreground",
}: AcousticWaveLogo3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 3.6:1 aspect ratio for the horizontal soundwave
    const canvasWidth = Math.round(size * 3.6);
    const canvasHeight = Math.round(size);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(canvasWidth, canvasHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, canvasWidth / canvasHeight, 0.1, 10);
    camera.position.set(0, 0, 4.3);

    // Warm Golden Lighting matching ref-1.jpg
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    const dirLight1 = new THREE.DirectionalLight(0xfff2d4, 3.5);
    dirLight1.position.set(2, 4, 4);
    const dirLight2 = new THREE.DirectionalLight(0xe08a0c, 2.4);
    dirLight2.position.set(-3, -2, 2.5);
    const pointLight = new THREE.PointLight(0xffb703, 4.0, 8);
    pointLight.position.set(0, 0, 3);

    scene.add(ambientLight, dirLight1, dirLight2, pointLight);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Golden Amber Material with Clearcoat Gloss
    const barMat = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: 0x78350f,
      emissiveIntensity: 0.38,
      roughness: 0.18,
      metalness: 0.12,
      clearcoat: 0.95,
      clearcoatRoughness: 0.06,
      reflectivity: 0.85,
    });

    const barCount = 44;
    const totalWidth = 3.8;
    const spacing = totalWidth / (barCount - 1);
    const startX = -totalWidth / 2;

    const barMeshes: { mesh: THREE.Mesh; index: number; phase: number; baseLen: number }[] = [];

    // Soundwave envelope formula matching ref-1.jpg (3 distinct lobes)
    const getEnvelopeHeight = (xNorm: number) => {
      const lobe1 = Math.exp(-Math.pow((xNorm - 0.21) / 0.085, 2)) * 0.52;
      const lobe2 = Math.exp(-Math.pow((xNorm - 0.50) / 0.09, 2)) * 1.00;
      const lobe3 = Math.exp(-Math.pow((xNorm - 0.79) / 0.08, 2)) * 0.64;

      const envelope = Math.max(lobe1, lobe2, lobe3, 0.035);
      return Math.max(0.06, envelope * 1.32);
    };

    const geometriesToDispose: THREE.BufferGeometry[] = [];

    for (let i = 0; i < barCount; i++) {
      const xNorm = i / (barCount - 1);
      const totalH = getEnvelopeHeight(xNorm);

      const radius = 0.026;
      const capLen = Math.max(0.001, totalH - radius * 2);

      const geo = new THREE.CapsuleGeometry(radius, capLen, 8, 16);
      geometriesToDispose.push(geo);

      const mesh = new THREE.Mesh(geo, barMat);
      const x = startX + i * spacing;
      mesh.position.set(x, 0, 0);

      barMeshes.push({
        mesh,
        index: i,
        phase: i * 0.28,
        baseLen: capLen,
      });

      mainGroup.add(mesh);
    }

    // Gentle 3D perspective angle
    mainGroup.rotation.set(0.12, -0.14, 0.01);

    let rafId = 0;
    let isHovered = false;

    const parentLink = canvas.closest("a") || canvas.parentElement;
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
    let hoverFactor = 0;

    const render = () => {
      if (!reduced) clock += 0.022 * (isHovered ? 1.7 : 1.0);

      const targetHover = isHovered ? 1.0 : 0.0;
      hoverFactor += (targetHover - hoverFactor) * 0.1;

      barMeshes.forEach(({ mesh, index, phase }) => {
        const wavePulse = Math.sin(clock * 3.4 + phase) * (0.07 + hoverFactor * 0.14);
        mesh.scale.y = 1.0 + wavePulse;
        mesh.position.z = Math.sin(clock * 2.1 + index * 0.25) * (0.015 + hoverFactor * 0.05);
      });

      mainGroup.rotation.y = -0.14 + Math.sin(clock * 0.7) * 0.05 + hoverFactor * 0.22;
      mainGroup.rotation.x = 0.12 + Math.cos(clock * 0.6) * 0.03 - hoverFactor * 0.12;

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
      geometriesToDispose.forEach((g) => g.dispose());
      barMat.dispose();
      renderer.dispose();
    };
  }, [size]);

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label="3D Acoustiwave Soundwave Logo"
        role="img"
        className="block h-auto object-contain"
        style={{ width: Math.round(size * 3.6), height: size }}
      />
      {showText && <span className={textClassName}>Acoustiwave</span>}
    </span>
  );
}
