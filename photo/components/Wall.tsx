"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const COUNT = 24;
const URLS = Array.from({ length: COUNT }, (_, i) => `/photos/w${i + 1}.jpg`);
const FOV = 54;
const LAYERS = 5;
const STEP = 22; // écart entre deux nappes : c'est lui qui donne l'espace
const START_D = 12; // recul initial : la première nappe remplit l'écran
const END_D = 10;

type Props = { onReady?: () => void; onLevel?: (n: number) => void };

/** Bruit déterministe : la paroi ne doit pas changer d'aspect à chaque remontage. */
function rnd(i: number, s = 1): number {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function Wall({ onReady, onLevel }: Props) {
  const host = useRef<HTMLDivElement | null>(null);
  const readyCb = useRef<Props["onReady"]>(onReady);
  const levelCb = useRef<Props["onLevel"]>(onLevel);
  readyCb.current = onReady;
  levelCb.current = onLevel;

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
    // brume mesurée depuis la caméra : c'est elle qui installe la profondeur
    scene.fog = new THREE.Fog(0x08080a, 26, 190);

    const camera = new THREE.PerspectiveCamera(
      FOV,
      el.clientWidth / el.clientHeight,
      0.1,
      420,
    );
    camera.position.set(0, 0, START_D);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    scene.add(group);

    /* ---------- textures ---------- */
    const loader = new THREE.TextureLoader();
    const sources: (THREE.Texture | null)[] = new Array(COUNT).fill(null);
    let disposed = false;
    let arrived = 0;

    type Tile = { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; z: number };
    let tiles: Tile[] = [];
    let built = false;

    // une seule texture par image, partagée : les UV sont cuits dans la géométrie
    const applyTextures = () => {
      tiles.forEach((t) => {
        if (t.mat.map) return;
        const slot = t.mesh.userData.slot as number;
        const src = sources[slot % COUNT];
        if (!src) return;
        src.colorSpace = THREE.SRGBColorSpace;
        t.mat.map = src;
        t.mat.needsUpdate = true;
      });
    };

    URLS.forEach((url, i) => {
      loader.load(
        url,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          sources[i] = tex;
          arrived += 1;
          if (built) applyTextures();
          if (arrived === 1) readyCb.current?.();
        },
        undefined,
        () => {
          arrived += 1;
          if (arrived === 1) readyCb.current?.();
        },
      );
    });

    /* ---------- nappes ---------- */
    let cols = 0;
    let rows = 0;

    const build = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      const aspect = w / h;
      const narrow = aspect < 0.9;
      const nextCols = narrow ? 4 : 6;
      if (nextCols === cols) return;

      tiles.forEach((t) => {
        group.remove(t.mesh);
        t.mesh.geometry.dispose();
        t.mat.dispose();
      });
      tiles = [];
      cols = nextCols;
      rows = narrow ? 5 : 4;

      // une nappe doit couvrir l'écran au moment où la caméra l'aborde :
      // la distance de référence est celle du départ (le cadrage initial)
      const refD = START_D / 1.15;
      const vh = 2 * refD * Math.tan((FOV / 2) * (Math.PI / 180));
      const vw = vh * aspect;
      for (let l = 0; l < LAYERS; l++) {
        const layerZ = -l * STEP;
        // une nappe lointaine est physiquement plus large : elle reste visible
        // dans le champ, donc dans les écarts de la nappe de devant
        const cov = 1.15 * (1 + 0.5 * l);
        const cellW = (vw * cov) / cols;
        const cellH = (vh * cov) / rows;
        // 0.9 : les tuiles ne se touchent plus, l'écart laisse voir la nappe du fond
        const tileW = cellW * 0.86;
        const tileH = cellH * 0.86;
        const dense = l === 0 || l === LAYERS - 1; // départ plein, fond bouché

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cell = r * cols + c;
            const key = l * 100 + cell;
            // des trous seulement dans les coins : on voit les nappes suivantes
            const coin =
              (r === 0 || r === rows - 1) && (c === 0 || c === cols - 1);
            if (!dense && coin && rnd(key, 2) < 0.55) continue;

            const geo = new THREE.PlaneGeometry(tileW, tileH);

            // recadrage "cover" de l'image dans la tuile, cuit dans les UV
            const imgAspect = 900 / 1125;
            const tileAspect = tileW / tileH;
            const rx = tileAspect > imgAspect ? 1 : tileAspect / imgAspect;
            const ry = tileAspect > imgAspect ? imgAspect / tileAspect : 1;
            const ox = (1 - rx) / 2 + (rnd(key, 1) - 0.5) * (1 - rx) * 0.55;
            const oy = (1 - ry) / 2 + (rnd(key, 5) - 0.5) * (1 - ry) * 0.55;
            const uv = geo.attributes.uv as THREE.BufferAttribute;
            for (let v = 0; v < uv.count; v++) {
              uv.setXY(v, uv.getX(v) * rx + ox, uv.getY(v) * ry + oy);
            }
            uv.needsUpdate = true;

            const mat = new THREE.MeshBasicMaterial({
              map: null,
              transparent: true,
              opacity: 0,
              side: THREE.DoubleSide,
              depthWrite: false,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.userData.slot = Math.floor(rnd(key, 9) * COUNT);

            const x = (c - (cols - 1) / 2) * cellW + (rnd(key, 4) - 0.5) * cellW * 0.1;
            const y = ((rows - 1) / 2 - r) * cellH + (rnd(key, 6) - 0.5) * cellH * 0.1;
            const z = layerZ + (rnd(key, 8) - 0.5) * 2.8;

            mesh.position.set(x, y, z);
            mesh.rotation.y = (rnd(key, 10) - 0.5) * 0.06;
            mesh.rotation.x = (rnd(key, 11) - 0.5) * 0.04;
            mesh.rotation.z = (rnd(key, 12) - 0.5) * 0.025;

            group.add(mesh);
            tiles.push({ mesh, mat, z });
          }
        }
      }

      built = true;
      applyTextures();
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
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);

    /* ---------- boucle ---------- */
    const clock = new THREE.Clock();
    let last = 0;
    let frames = 0;
    let raf = 0;
    let level = -1;

    const smooth = (v: number) => v * v * (3 - 2 * v); // ease-in-out doux
    const zEnd = -(LAYERS - 1) * STEP + END_D;

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      const dt = Math.min(0.1, Math.max(0.001, t - last));
      last = t;
      frames += 1;

      const k = 1 - Math.exp(-dt * 4);
      mx += (tx - mx) * (reduce ? 0 : k);
      my += (ty - my) * (reduce ? 0 : k);

      // progression dans la travée du hero
      const hero = el.closest(".hero") as HTMLElement | null;
      const span = Math.max(
        1,
        (hero?.offsetHeight ?? window.innerHeight) - window.innerHeight,
      );
      const p = clamp01(window.scrollY / span);

      // la caméra avance dans l'espace : c'est tout le principe
      const camZ = START_D + (zEnd - START_D) * smooth(p);

      // léger balancement latéral pendant l'avance : le parallaxe rend la profondeur évidente
      const sway = reduce ? 0 : Math.sin(p * Math.PI * 2) * 0.8;
      const bob = reduce ? 0 : Math.cos(p * Math.PI * 2) * 0.45;
      camera.position.set(mx * 1.3 + sway, -my * 0.9 + bob, camZ);
      camera.lookAt(mx * 0.7 + sway * 0.5, -my * 0.5 + bob * 0.5, camZ - 12);
      group.rotation.z = (reduce ? 0 : Math.sin(t * 0.13) * 0.006) + mx * 0.012;

      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const d = camZ - tile.z; // distance devant la caméra
        const near = clamp01((d - 0.7) / 2.6); // on traverse sans rester bloqué dessus
        const far = clamp01((STEP * 3 - d) / (STEP * 1.1)); // les nappes du fond restent visibles
        const intro = reduce ? 1 : clamp01((t - 0.1) / 0.9);
        const o = Math.min(near, far) * intro;
        tile.mat.opacity = tile.mat.map ? o : 0;
        tile.mesh.visible = tile.mat.opacity > 0.004;
      }

      renderer.render(scene, camera);

      const nextLevel = Math.max(
        0,
        Math.min(LAYERS - 1, Math.round((START_D - camZ) / STEP)),
      );
      if (nextLevel !== level) {
        level = nextLevel;
        levelCb.current?.(level);
      }

      if (DEBUG) {
        (window as unknown as Record<string, unknown>).__d = {
          frames,
          calls: renderer.info.render.calls,
          maps: tiles.filter((x) => !!x.mat.map).length,
          tiles: tiles.length,
          cols,
          rows,
          p: +p.toFixed(3),
          camZ: +camZ.toFixed(2),
          level,
          vis: tiles.filter((x) => x.mesh.visible).length,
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
      sources.forEach((t) => t?.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="wall" ref={host} aria-hidden="true" />;
}
