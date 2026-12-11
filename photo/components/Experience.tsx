"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type SceneProps = {
  progress: React.MutableRefObject<number>;
  onIndex: (index: number) => void;
  onReady: () => void;
  portrait: boolean;
};

const COUNT = 6;
const GAP = 5.4;
const DIST = 8;
const FOV = 50;

/**
 * Traversée en three.js pur : chaque tirage occupe un plan à une profondeur
 * fixe, le scroll déplace la caméra. L'image courante remplit le cadre, la
 * suivante arrive du fond, l'image quittée passe derrière.
 */
export default function Experience({ progress, onIndex, onReady, portrait }: SceneProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;

    const DEBUG = typeof window !== "undefined" && window.location.search.includes("debug");
    const ratio = portrait ? 9 / 16 : 16 / 9;
    const paths = Array.from(
      { length: COUNT },
      (_, i) => `/photos/${portrait ? "portrait-" : "cov"}${i + 1}.jpg`,
    );

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        preserveDrawingBuffer: process.env.NODE_ENV !== "production",
      });
    } catch {
      onReady();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(new THREE.Color("#08080a"), 1);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;z-index:1;display:block";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog("#08080a", 10, 26);
    const camera = new THREE.PerspectiveCamera(FOV, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0, 0);

    const loader = new THREE.TextureLoader();
    const meshes: THREE.Mesh[] = [];
    const materials: THREE.MeshBasicMaterial[] = [];
    let loaded = 0;
    let disposed = false;

    for (let i = 0; i < COUNT; i += 1) {
      const material = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(ratio, 1), material);
      mesh.position.z = -DIST;
      mesh.visible = false;
      meshes.push(mesh);
      materials.push(material);
      scene.add(mesh);

      loader.load(
        paths[i],
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          material.map = tex;
          material.needsUpdate = true;
          loaded += 1;
          if (loaded === 1) onReady();
        },
        undefined,
        () => {
          loaded += 1;
          if (loaded === COUNT) onReady();
        },
      );
    }

    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let lastIndex = -1;
    const clock = new THREE.Clock();
    let frames = 0;

    const frame = () => {
      const t = clock.getElapsedTime();
      const p = progress.current * (COUNT - 1);
      const aspect = window.innerWidth / window.innerHeight;

      // Couverture plein cadre : on prend la contrainte la plus forte.
      const hh = Math.tan((FOV * Math.PI) / 360);
      const coverH = 2 * hh * DIST * 1.06;
      const coverW = coverH * aspect;
      const scale = Math.max(coverH, coverW / ratio) * (1.015 + Math.sin(t * 0.22) * 0.008);

      for (let i = 0; i < COUNT; i += 1) {
        const mesh = meshes[i];
        const offset = p - i;
        const w = Math.max(0, 1 - Math.abs(offset) / 1.15);

        mesh.position.z = -offset * GAP - DIST;
        mesh.position.x = pointer.x * 0.06 * (1 + Math.abs(offset) * 0.2);
        mesh.position.y = -pointer.y * 0.04 * (1 + Math.abs(offset) * 0.2);
        mesh.rotation.z = offset * 0.012;
        mesh.scale.setScalar(scale);
        // Une texture absente rendrait un plan blanc : on garde l'opacité à zéro.
        materials[i].opacity = materials[i].map ? w * w * Math.min(1, t * 0.9 + 0.15) : 0;
        mesh.visible = w > 0.004;
      }

      renderer.render(scene, camera);

      const index = Math.min(COUNT - 1, Math.max(0, Math.round(p)));
      if (index !== lastIndex) {
        lastIndex = index;
        onIndex(index);
      }

      frames += 1;
      if (DEBUG) {
        (window as unknown as Record<string, unknown>).__d = {
          frames,
          calls: renderer.info.render.calls,
          scale: +scale.toFixed(2),
          maps: materials.filter((m) => !!m.map).length,
          vis: meshes.filter((m) => m.visible).length,
          op: +materials[0].opacity.toFixed(2),
          w: renderer.domElement.width,
          h: renderer.domElement.height,
          ar: +aspect.toFixed(2),
          ratio: +ratio.toFixed(2),
        };
      }
      if (process.env.NODE_ENV !== "production") {
        (window as unknown as Record<string, unknown>).__dbg = {
          scale: +scale.toFixed(3),
          opacity: +materials[0].opacity.toFixed(3),
          hasMap: !!materials[0].map,
          p: +progress.current.toFixed(3),
          calls: renderer.info.render.calls,
          frames,
        };
        if (frames === 45) {
          (window as unknown as Record<string, unknown>).__snap = renderer.domElement.toDataURL(
            "image/jpeg",
            0.85,
          );
        }
      }

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      meshes.forEach((m) => m.geometry.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [portrait, progress, onIndex, onReady]);

  return <div ref={host} aria-hidden="true" />;
}
