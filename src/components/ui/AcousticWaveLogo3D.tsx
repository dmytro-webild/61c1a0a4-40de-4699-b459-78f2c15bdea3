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
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 10);
    camera.position.set(0, 0, 3.2);

    const getVarColor = (name: string, fallback: number) => {
      if (typeof window === "undefined") return new THREE.Color(fallback);
      const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return val ? new THREE.Color(val) : new THREE.Color(fallback);
    };

    const accentColor = getVarColor("--glass-glow", 0xc8f2ff);
    const midColor = getVarColor("--glow-mid", 0x3fa7c9);
    const tintColor = getVarColor("--glass-tint", 0x5fb8d8);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    const dirLight = new THREE.DirectionalLight(accentColor, 2.8);
    dirLight.position.set(2, 3, 4);
    const pointLight = new THREE.PointLight(midColor, 3.5, 5);
    pointLight.position.set(0, 0, 1.5);
    scene.add(ambientLight, dirLight, pointLight);

    const group = new THREE.Group();
    scene.add(group);

    // Glowing core
    const coreMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: midColor,
      emissiveIntensity: 0.9,
      roughness: 0.15,
      metalness: 0.85,
    });
    const coreGeo = new THREE.IcosahedronGeometry(0.22, 2);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Glass material for wave rings & sound bars matching site hero glass style
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: tintColor,
      metalness: 0.85,
      roughness: 0.12,
      transmission: 0.6,
      thickness: 0.8,
      ior: 1.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.95,
    });

    // Wave Torus Rings
    const ringGeo1 = new THREE.TorusGeometry(0.55, 0.05, 16, 48);
    const ring1 = new THREE.Mesh(ringGeo1, glassMat);
    ring1.rotation.x = Math.PI / 3;

    const ringGeo2 = new THREE.TorusGeometry(0.8, 0.04, 16, 48);
    const ring2 = new THREE.Mesh(ringGeo2, glassMat);
    ring2.rotation.y = Math.PI / 4;

    group.add(ring1, ring2);

    // Sound equalizer bars in arc
    const barMeshes: THREE.Mesh[] = [];
    const barCount = 5;
    const barGeo = new THREE.BoxGeometry(0.06, 0.4, 0.06);

    for (let i = 0; i < barCount; i++) {
      const norm = (i / (barCount - 1)) * 2 - 1;
      const mesh = new THREE.Mesh(barGeo, glassMat);
      mesh.position.x = norm * 0.75;
      mesh.position.z = -0.15;
      mesh.userData = { norm, index: i };
      barMeshes.push(mesh);
      group.add(mesh);
    }

    // 3D Text ring with "ACOUSTIC WAVE"
    const textCanvas = document.createElement("canvas");
    textCanvas.width = 1024;
    textCanvas.height = 128;
    const textCtx = textCanvas.getContext("2d");
    if (textCtx) {
      textCtx.font = "900 64px 'Inter Tight', sans-serif";
      textCtx.fillStyle = "#ffffff";
      textCtx.textAlign = "center";
      textCtx.textBaseline = "middle";
      textCtx.shadowColor = "#3fa7c9";
      textCtx.shadowBlur = 14;
      textCtx.fillText("ACOUSTIC WAVE  ✦  ACOUSTIC WAVE  ✦  ", 512, 64);
    }
    const textTex = new THREE.CanvasTexture(textCanvas);
    textTex.wrapS = THREE.RepeatWrapping;
    textTex.wrapT = THREE.ClampToEdgeWrapping;
    textTex.repeat.set(1, 1);

    const textRingMat = new THREE.MeshStandardMaterial({
      map: textTex,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      emissive: accentColor,
      emissiveMap: textTex,
      emissiveIntensity: 0.85,
    });
    const textRingGeo = new THREE.CylinderGeometry(0.92, 0.92, 0.22, 48, 1, true);
    const textRingMesh = new THREE.Mesh(textRingGeo, textRingMat);
    group.add(textRingMesh);

    group.rotation.set(0.2, -0.4, 0.1);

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
    const render = () => {
      if (!reduced) clock += 0.02 * (isHovered ? 2.5 : 1);

      coreMesh.scale.setScalar(1 + Math.sin(clock * 3) * 0.12);
      ring1.rotation.z = clock * 1.2;
      ring2.rotation.z = -clock * 0.9;
      ring1.rotation.y = Math.sin(clock * 0.8) * 0.3;
      textTex.offset.x = clock * 0.08;

      barMeshes.forEach((bar) => {
        const idx = bar.userData.index;
        const wave = Math.sin(clock * 4 + idx * 0.8) * 0.3;
        bar.scale.y = 1 + wave;
      });

      group.rotation.y += (isHovered ? 0.8 : 0.4) * 0.01;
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
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      glassMat.dispose();
      barGeo.dispose();
      textRingGeo.dispose();
      textRingMat.dispose();
      textTex.dispose();
      renderer.dispose();
    };
  }, [size]);

  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        aria-label="3D AcousticWave Logo"
        role="img"
        className="size-full object-contain"
      />
    </span>
  );
}
