"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type AcousticWaveLogo3DProps = {
  className?: string;
  size?: number;
};

export default function AcousticWaveLogo3D({ className = "size-8", size = 36 }: AcousticWaveLogo3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 10);
    camera.position.set(0, 0, 3.8);

    const getVarColor = (name: string, fallback: number) => {
      if (typeof window === "undefined") return new THREE.Color(fallback);
      const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return val ? new THREE.Color(val) : new THREE.Color(fallback);
    };

    const accentColor = getVarColor("--text-accent", 0x127bf2);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    const dirLight1 = new THREE.DirectionalLight(0xfff5ea, 2.8);
    dirLight1.position.set(3.5, 4.5, 5);
    const dirLight2 = new THREE.DirectionalLight(accentColor, 1.4);
    dirLight2.position.set(-3.5, -2, 2.5);
    const pointLight = new THREE.PointLight(0xffdfb3, 2.2, 7);
    pointLight.position.set(0, 1, 2.5);

    scene.add(ambientLight, dirLight1, dirLight2, pointLight);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Architectural Frame Geometry (recessed skylight / baffle frame)
    const createFrameGeo = (w: number, h: number, border: number, depth: number, radius: number) => {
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
        bevelThickness: 0.03,
        bevelSize: 0.02,
        bevelSegments: 3,
      });
      geom.center();
      return geom;
    };

    // Wavy Slat Geometry builder matching ref-1.jpg
    const createWavySlatGeo = (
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

      // Top edge curve
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const x = -halfW + t * width;
        const wave = Math.sin(t * Math.PI * frequency + phase) * amplitude + Math.cos(t * Math.PI * 1.5 + phase * 0.7) * (amplitude * 0.3);
        const y = height / 2 + wave;
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }

      // Right end
      const endT = 1;
      const endWave = Math.sin(endT * Math.PI * frequency + phase) * amplitude + Math.cos(endT * Math.PI * 1.5 + phase * 0.7) * (amplitude * 0.3);
      shape.lineTo(halfW, -height / 2 + endWave);

      // Bottom edge curve
      for (let i = segments; i >= 0; i--) {
        const t = i / segments;
        const x = -halfW + t * width;
        const wave = Math.sin(t * Math.PI * frequency + phase) * amplitude + Math.cos(t * Math.PI * 1.5 + phase * 0.7) * (amplitude * 0.3);
        const y = -height / 2 + wave;
        shape.lineTo(x, y);
      }

      // Left end closure
      const startWave = Math.sin(phase) * amplitude + Math.cos(phase * 0.7) * (amplitude * 0.3);
      shape.lineTo(-halfW, height / 2 + startWave);

      const geom = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
        curveSegments: 32,
      });
      geom.center();
      return geom;
    };

    // Frame Material - Clean architectural white / subtle cream finish
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xf3f5f8,
      roughness: 0.25,
      metalness: 0.1,
    });

    // Natural Wood Acoustic Baffle Materials (Natural Blonde Oak, Honey Birch, Teak Finish)
    const oakMat1 = new THREE.MeshPhysicalMaterial({
      color: 0xdfb78c,
      roughness: 0.36,
      metalness: 0.08,
      clearcoat: 0.45,
      clearcoatRoughness: 0.15,
      reflectivity: 0.6,
    });

    const oakMat2 = new THREE.MeshPhysicalMaterial({
      color: 0xe6c59d,
      roughness: 0.32,
      metalness: 0.06,
      clearcoat: 0.5,
      clearcoatRoughness: 0.12,
    });

    const teakMat = new THREE.MeshPhysicalMaterial({
      color: 0xcf9b67,
      roughness: 0.4,
      metalness: 0.1,
      clearcoat: 0.35,
      clearcoatRoughness: 0.18,
    });

    // Build Architectural Frame
    const frameGeo = createFrameGeo(2.5, 1.55, 0.15, 0.18, 0.32);
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.position.z = -0.05;

    const logoGroup = new THREE.Group();
    logoGroup.add(frameMesh);

    // Build 8 Parallel Wavy Acoustic Panel Slats
    const slatCount = 8;
    const slatWidth = 2.15;
    const slatHeight = 0.095;
    const slatDepth = 0.22;
    const slatSpacing = 1.22 / (slatCount - 1);
    const startY = 0.61;

    const slats: { mesh: THREE.Mesh; origY: number; origZ: number; phase: number; index: number }[] = [];
    const woodMats = [oakMat1, oakMat2, teakMat];

    for (let i = 0; i < slatCount; i++) {
      const phase = i * 0.48;
      const slatGeo = createWavySlatGeo(slatWidth, slatHeight, slatDepth, 0.11, 2.2, phase);
      const mat = woodMats[i % woodMats.length];
      const mesh = new THREE.Mesh(slatGeo, mat);

      const y = startY - i * slatSpacing;
      const z = 0.04 + Math.sin(i * 0.7) * 0.02;
      mesh.position.set(0, y, z);

      slats.push({ mesh, origY: y, origZ: z, phase, index: i });
      logoGroup.add(mesh);
    }

    // Scale & Position
    const fitScale = 0.72;
    logoGroup.scale.setScalar(fitScale);

    mainGroup.add(logoGroup);
    mainGroup.rotation.set(0.35, -0.32, 0.08);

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
      if (!reduced) clock += 0.016 * (isHovered ? 1.8 : 1.0);

      const targetExpand = isHovered ? 1.0 : 0.0;
      expandFactor += (targetExpand - expandFactor) * 0.08;

      slats.forEach(({ mesh, origY, origZ, phase, index }) => {
        const wave = Math.sin(clock * 2.2 + phase) * (0.025 + expandFactor * 0.04);
        mesh.position.y = origY + Math.sin(clock * 1.6 + index * 0.5) * (0.01 + expandFactor * 0.02);
        mesh.position.z = origZ + wave + expandFactor * 0.08 * Math.sin(index * 0.8);
        mesh.rotation.x = Math.sin(clock * 1.4 + phase) * (0.03 + expandFactor * 0.08);
      });

      mainGroup.rotation.y = -0.32 + Math.sin(clock * 0.6) * 0.06 + expandFactor * 0.25;
      mainGroup.rotation.x = 0.35 + Math.cos(clock * 0.5) * 0.04 - expandFactor * 0.15;
      mainGroup.rotation.z = 0.08 + Math.sin(clock * 0.4) * 0.03;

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
      frameGeo.dispose();
      slats.forEach((s) => s.mesh.geometry.dispose());
      frameMat.dispose();
      oakMat1.dispose();
      oakMat2.dispose();
      teakMat.dispose();
      renderer.dispose();
    };
  }, [size]);

  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        aria-label="3D Wavy Acoustic Panel Logo"
        role="img"
        className="size-full object-contain"
      />
    </span>
  );
}
