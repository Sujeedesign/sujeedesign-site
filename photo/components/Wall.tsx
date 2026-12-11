"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const COUNT = 24;
const URLS = Array.from({ length: COUNT }, (_, i) => `/photos/w${i + 1}.jpg`);
const FOV = 54;

type Props = { onReady?: () => void };

/** Bruit déterministe : la paroi ne doit pas changer d'aspect à chaque remontage. */
function rnd(i: number, s = 1): number {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export default function Wall({ onReady }: Props) {
  const host = useRef<HTMLDivElement | null>(null);
  const cb = useRef<Props["onReady"]>(onReady);
  cb.current = onReady;

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const DEBUG = window.location.search.includes("debug");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return; // pas de WebGL : on garde le hero noir, les sections restent lisibles
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(el.clientWidth, el.clientHeight, false);
    renderer.domElement.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x08080a);
    scene.fog = new THREE.Fog(0x08080a, 14, 40);

    const camera = new THREE.PerspectiveCamera(
      FOV,
      el.clientWidth / el.clientHeight,
      0.1,
      200,
    );
    camera.position.set(0.35, 0.2, 9);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    scene.add(group);

    /* ---------- textures ---------- */
    const loader = new THREE.TextureLoader();
    const textures: (THREE.Texture | null)[] = new Array(COUNT).fill(null);
    let disposed = false;
    let arrived = 0;

    type Tile = {
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      base: THREE.Vector3;
      delay: number;
      depth: number;
    };
    let tiles: Tile[] = [];

    URLS.forEach((url, i) => {
      loader.load(
        url,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
          tex.repeat.set(0.82, 0.82);
          tex.offset.set(rnd(i, 3) * 0.18, rnd(i, 5) * 0.18);
          textures[i] = tex;

          // la planche peut déjà exister si la texture arrive après la construction
          const tile = tiles.find((t) => t.mesh.userData.slot === i);
          if (tile) {
            tile.mat.map = tex;
            tile.mat.needsUpdate = true;
          }

          arrived += 1;
          if (arrived === 1) cb.current?.();
        },
        undefined,
        () => {
          arrived += 1;
          if (arrived === 1) cb.current?.();
        },
      );
    });

    /* ---------- construction de la paroi ---------- */
    const GAPY = 2.32;
    let cols = 0;
    let rows = 0;
    let camZ = 9;

    const build = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      const aspect = w / h;
      const narrow = aspect < 0.85;
      const nextCols = narrow ? 4 : 6;
      if (nextCols === cols) return;

      tiles.forEach((t) => {
        group.remove(t.mesh);
        t.mesh.geometry.dispose();
        t.mat.dispose();
      });
      tiles = [];
      cols = nextCols;
      rows = COUNT / cols;

      const GAPX = narrow ? 1.88 : 1.92;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const geo = new THREE.PlaneGeometry(1.7, 2.15);
          const mat = new THREE.MeshBasicMaterial({
            map: textures[i] ?? null,
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.userData.slot = i;

          const x = (c - (cols - 1) / 2) * GAPX;
          const y = ((rows - 1) / 2 - r) * GAPY;
          const z =
            -Math.pow(Math.abs(c - (cols - 1) / 2), 1.7) * 0.92 + (r % 2 ? 0.35 : 0);

          mesh.position.set(x, y, z);
          mesh.rotation.y = -(c - (cols - 1) / 2) * 0.235;
          mesh.rotation.x = (r - (rows - 1) / 2) * 0.035;
          mesh.rotation.z = (rnd(i, 7) - 0.5) * 0.03;
          mesh.scale.setScalar(0.86 + rnd(i, 11) * 0.3);

          group.add(mesh);
          tiles.push({
            mesh,
            mat,
            base: new THREE.Vector3(x, y, z),
            delay: i * 0.028,
            depth: Math.abs(z),
          });
        }
      }

      // cadrage : tout tient sur desktop, la paroi déborde un peu sur mobile
      const tan = Math.tan((FOV / 2) * (Math.PI / 180));
      const zW = (cols * GAPX * 1.06) / 2 / (tan * aspect);
      const zH = (rows * GAPY * 1.06) / 2 / tan;
      camZ = narrow ? Math.min(zW, zH) * 0.92 : Math.max(zW, zH) * 0.94;
      camera.position.set(0.35, 0.2, camZ);
      camera.lookAt(0, 0, 0);
    };

    const frame = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      if (!cols) return;
      const aspect = w / h;
      const tan = Math.tan((FOV / 2) * (Math.PI / 180));
      const GAPX = aspect < 0.85 ? 1.88 : 1.92;
      const zW = (cols * GAPX * 1.06) / 2 / (tan * aspect);
      const zH = (rows * GAPY * 1.06) / 2 / tan;
      camZ =
        aspect < 0.85 ? Math.min(zW, zH) * 0.92 : Math.max(zW, zH) * 0.94;
      camera.position.set(0.35, 0.2, camZ);
      camera.lookAt(0, 0, 0);
    };

    build();

    /* ---------- interactions ---------- */
    let tx = 0;
    let ty = 0;
    let mx = 0;
    let my = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      build(); // no-op si le nombre de colonnes ne change pas
      frame();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);

    /* ---------- boucle ---------- */
    const clock = new THREE.Clock();
    let last = 0;
    let frames = 0;
    let raf = 0;

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      const dt = Math.min(0.1, Math.max(0.001, t - last));
      last = t;
      frames += 1;

      const k = 1 - Math.exp(-dt * 4);
      mx += (tx - mx) * (reduce ? 0 : k);
      my += (ty - my) * (reduce ? 0 : k);

      const sy = window.scrollY;
      group.rotation.y = (reduce ? 0 : Math.sin(t * 0.11) * 0.2) + mx * 0.26;
      group.rotation.x = (reduce ? 0 : Math.sin(t * 0.09) * 0.035) - my * 0.14;
      group.position.y = (reduce ? 0 : Math.sin(t * 0.2) * 0.08) - sy * 0.0016;
      camera.position.z = camZ - Math.min(sy * 0.0025, 2.2);

      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const k2 = reduce
          ? 1
          : Math.min(1, Math.max(0, (t - 0.15 - tile.delay) / 1.1));
        const e = 1 - Math.pow(1 - k2, 3);
        tile.mat.opacity = tile.mat.map
          ? e * Math.max(0.34, 0.98 - tile.depth * 0.055)
          : 0;
        tile.mesh.position.y = tile.base.y - (1 - e) * 0.9;
        tile.mesh.position.z = tile.base.z + (1 - e) * 2.2;
      }

      renderer.render(scene, camera);

      if (DEBUG) {
        (window as unknown as Record<string, unknown>).__d = {
          frames,
          calls: renderer.info.render.calls,
          maps: tiles.filter((x) => !!x.mat.map).length,
          tiles: tiles.length,
          cols,
          rows,
          z: +camZ.toFixed(2),
          w: renderer.domElement.width,
          h: renderer.domElement.height,
        };
      }
    };

    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      tiles.forEach((t) => {
        t.mesh.geometry.dispose();
        t.mat.dispose();
      });
      textures.forEach((t) => t?.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="wall" ref={host} aria-hidden="true" />;
}
