"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const COUNT = 16;
const URLS = Array.from({ length: COUNT }, (_, i) => `/photos/t${i + 1}.jpg`);
const FOV = 54;
const LAYERS = 5;
// écart entre deux nappes : c'est l'air sur l'axe Z. 32 tassait encore les plans
// les uns sur les autres ; 46 laisse le temps de voir une nappe s'ouvrir, de
// traverser le vide, puis d'aborder la suivante.
const STEP = 46;
const START_D = 31; // recul initial : assez loin pour que rien ne soit deja ouvert
// la caméra s'arrête aussi loin de la dernière nappe qu'elle n'en part :
// le dernier tableau est cadré comme le premier, pas collé à l'objectif
const END_D = 31;
// fenêtre d'ouverture d'un tirage, en unités de profondeur : il commence à
// pivoter à 28 unités de l'objectif et n'est de profil qu'à 11. Plus la fenêtre
// est large, plus la disparition est lente à l'écran.
const OPEN_FROM = 28;
const OPEN_FULL = 11;

/** Flou gaussien en disque (16 taps, spirale de Vogel) : un vrai défocus d'objectif. */
const BLUR_CHUNK = /* glsl */ `
  #ifdef USE_MAP
    vec4 sampledDiffuseColor = texture2D( map, vMapUv );
    if ( uBlur > 0.00005 ) {
      vec4 acc = sampledDiffuseColor * 0.149465;
      acc += texture2D( map, vMapUv + vec2( +0.176777, +0.000000 ) * uBlur ) * 0.137802;
      acc += texture2D( map, vMapUv + vec2( -0.225772, +0.206826 ) * uBlur ) * 0.117134;
      acc += texture2D( map, vMapUv + vec2( +0.034558, -0.393771 ) * uBlur ) * 0.099565;
      acc += texture2D( map, vMapUv + vec2( +0.284571, +0.371173 ) * uBlur ) * 0.084632;
      acc += texture2D( map, vMapUv + vec2( -0.522223, -0.092374 ) * uBlur ) * 0.071939;
      acc += texture2D( map, vMapUv + vec2( +0.494695, -0.314685 ) * uBlur ) * 0.061149;
      acc += texture2D( map, vMapUv + vec2( -0.165466, +0.615525 ) * uBlur ) * 0.051978;
      acc += texture2D( map, vMapUv + vec2( -0.315561, -0.607594 ) * uBlur ) * 0.044182;
      acc += texture2D( map, vMapUv + vec2( +0.684642, +0.250030 ) * uBlur ) * 0.037555;
      acc += texture2D( map, vMapUv + vec2( -0.712256, +0.294009 ) * uBlur ) * 0.031923;
      acc += texture2D( map, vMapUv + vec2( +0.343355, -0.733729 ) * uBlur ) * 0.027135;
      acc += texture2D( map, vMapUv + vec2( +0.253730, +0.808932 ) * uBlur ) * 0.023065;
      acc += texture2D( map, vMapUv + vec2( -0.764746, -0.443186 ) * uBlur ) * 0.019606;
      acc += texture2D( map, vMapUv + vec2( +0.897134, -0.197232 ) * uBlur ) * 0.016665;
      acc += texture2D( map, vMapUv + vec2( -0.547507, +0.778772 ) * uBlur ) * 0.014166;
      acc += texture2D( map, vMapUv + vec2( -0.126487, -0.976090 ) * uBlur ) * 0.012041;
      sampledDiffuseColor = acc;
    }

    // modelé du tirage : lumière venant du haut, bords légèrement dans l'ombre
    float vertical = mix( 1.08, 0.82, 1.0 - vTileUv.y );
    float edge = min( min( vTileUv.x, 1.0 - vTileUv.x ), min( vTileUv.y, 1.0 - vTileUv.y ) );
    float rim = mix( 0.78, 1.0, smoothstep( 0.0, 0.055, edge ) );
    float shade = vertical * rim;

    // ---- silhouette floue ----
    // le flou ne touchait que le contenu du tirage : le bord du plan restait
    // une arête au cutter. Un défocus réel étale aussi le contour. On estompe
    // donc l'alpha sur la même largeur que la dispersion du flou, ce qui fond
    // le tirage dans le noir au lieu de le découper net.
    float feather = uBlur * 1.6;
    float silhouette = feather > 0.0005
      ? smoothstep( 0.0, feather, edge )
      : 1.0;

    gTileColor = vec4( sampledDiffuseColor.rgb * shade, 1.0 );
    diffuseColor *= vec4(
      sampledDiffuseColor.rgb * shade,
      sampledDiffuseColor.a * silhouette
    );
  #endif
`;

/** Même flou pour la couche "emissive" : on réutilise l'échantillon déjà calculé. */
const BLUR_EMISSIVE = /* glsl */ `
  #ifdef USE_EMISSIVEMAP
    totalEmissiveRadiance *= gTileColor.rgb;
  #endif
`;

type Props = { onReady?: () => void; onLevel?: (n: number) => void };

/** Bruit déterministe : la paroi ne doit pas changer d'aspect à chaque remontage. */
function rnd(i: number, s = 1): number {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

type Tile = {
  pivot: THREE.Group;
  mesh: THREE.Mesh;
  mat: THREE.MeshLambertMaterial;
  z: number;
  layerZ: number;
  h2: number;
  layerScale: number;
  baseX: number;
  baseY: number;
  baseRotY: number;
  baseRotZ: number;
  side: number;
  blur: { value: number };
};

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
    const narrow = el.clientWidth / el.clientHeight < 0.9;
    const lowPower = narrow || (window.devicePixelRatio || 1) > 2.5;
    const FORCE_OPEN = parseFloat(
      new URLSearchParams(window.location.search).get("open") || "",
    );
    const FORCE_BLUR = window.location.search.includes("noblur")
      ? 0
      : window.location.search.includes("blurtest")
        ? 0.05
        : -1;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        // seulement pour les mesures de couverture en dev (?px)
        preserveDrawingBuffer: window.location.search.includes("px"),
      });
    } catch {
      return; // pas de WebGL : on garde le hero noir, les sections restent lisibles
    }

    // 16 taps de flou par pixel : on plafonne un peu plus bas sur mobile
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? 1.6 : 2));
    renderer.setSize(el.clientWidth, el.clientHeight, false);
    renderer.domElement.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x08080a);
    // brume mesurée depuis la caméra : c'est elle qui installe la profondeur
    scene.fog = new THREE.Fog(0x08080a, 34, 240);

    const camera = new THREE.PerspectiveCamera(
      FOV,
      el.clientWidth / el.clientHeight,
      0.1,
      420,
    );
    camera.position.set(0, 0, START_D);
    camera.lookAt(0, 0, 0);

    /* ---------- éclairage ---------- */
    const ambient = new THREE.AmbientLight(0xffffff, lowPower ? 0.42 : 0.4);
    scene.add(ambient);

    // lumière principale : presque dans l'axe de la caméra, décalée vers le haut,
    // pour que chaque nappe projette son ombre sur celle qui est derrière
    const key = new THREE.DirectionalLight(0xfff6ea, lowPower ? 0.9 : 1.38);
    key.position.set(5, 10, 18);
    scene.add(key);
    scene.add(key.target);

    // lumière latérale douce : elle donne le dégradé clair/foncé d'un bord à l'autre
    const side = new THREE.DirectionalLight(0xffffff, 0.9);
    side.position.set(30, 4, START_D);
    scene.add(side);

    // un léger contre-jour pour détacher les bords des photos du noir
    const rim = new THREE.DirectionalLight(0x9fb4d8, 0.45);
    rim.position.set(-18, -8, START_D);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    // ombre portée façon studio : une tache douce derrière chaque tirage.
    // Un vrai shadow map sur 113 plans coûtait des frames pour un gain invisible.
    const shadowTex = (() => {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const g = c.getContext("2d")!;
      const grd = g.createRadialGradient(64, 64, 6, 64, 64, 62);
      grd.addColorStop(0, "rgba(0,0,0,0.85)");
      grd.addColorStop(0.55, "rgba(0,0,0,0.45)");
      grd.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, 128, 128);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    })();
    const shadowGeo = new THREE.PlaneGeometry(1, 1);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      color: 0x000000,
      toneMapped: false,
    });

    /* ---------- textures ---------- */
    const loader = new THREE.TextureLoader();
    const sources: (THREE.Texture | null)[] = new Array(COUNT).fill(null);
    let disposed = false;
    let arrived = 0;

    let tiles: Tile[] = [];
    let layerGroups: THREE.Group[] = [];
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
        t.mat.emissiveMap = src;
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

    /** Matériau éclairé + flou de profondeur de champ par tuile. */
    const makeMaterial = (): { mat: THREE.MeshLambertMaterial; blur: { value: number } } => {
      const blur = { value: 0 };
      const mat = new THREE.MeshLambertMaterial({
        map: null,
        emissive: 0xffffff,
        emissiveIntensity: 0.36,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      mat.shadowSide = THREE.DoubleSide;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uBlur = blur;
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec2 vTileUv;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvTileUv = uv;");
        shader.fragmentShader = shader.fragmentShader
          .replace(
            "#include <common>",
            "#include <common>\nuniform float uBlur;\nvec4 gTileColor = vec4( 0.0 );\nvarying vec2 vTileUv;",
          )
          .replace("#include <map_fragment>", BLUR_CHUNK)
          .replace("#include <emissivemap_fragment>", BLUR_EMISSIVE);
      };
      mat.customProgramCacheKey = () => "tile-blur";
      return { mat, blur };
    };

    /* ---------- nappes ---------- */
    let cols = 0;
    let rows = 0;

    const build = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      const aspect = w / h;
      const isNarrow = aspect < 0.9;
      // sur mobile la trame est plus dense : 10 tirages par nappe au lieu de 8,
      // sinon le cadre est troué de grandes zones noires entre les images
      const nextCols = isNarrow ? 2 : 4;
      if (nextCols === cols) return;

      tiles.forEach((t) => {
        t.mesh.geometry.dispose();
        t.mat.dispose();
      });
      layerGroups.forEach((lg) => group.remove(lg));
      layerGroups = [];
      tiles = [];
      cols = nextCols;
      rows = isNarrow ? 5 : 3;

      // une nappe doit couvrir l'écran au moment où la caméra l'aborde :
      // la distance de référence est celle du départ (le cadrage initial)
      const refD = START_D / 1.15;
      const vh = 2 * refD * Math.tan((FOV / 2) * (Math.PI / 180));
      const vw = vh * aspect;

      for (let l = 0; l < LAYERS; l++) {
        const layerZ = -l * STEP;
        // chaque nappe est un groupe mis à l'échelle en direct : le cadrage reste
        // le même à toutes les distances, donc l'écran est toujours couvert d'un
        // bord à l'autre au lieu de voir les plans du fond se tasser au centre.
        const lg = new THREE.Group();
        lg.position.set(0, 0, layerZ);
        lg.userData.layerZ = layerZ;
        group.add(lg);
        layerGroups.push(lg);
        // toutes les nappes partagent le même cadrage : la taille à l'écran ne
        // dépend que de la distance (f). Un cov qui grandissait avec l envoyait
        // les colonnes extérieures hors du cadre et trouait le fond.
        // la trame déborde du cadre : les colonnes extérieures sont hors champ,
        // donc l'écran est couvert jusqu'aux bords au lieu d'un bloc central
        const cov = isNarrow ? 1.86 : 1.62;
        const cellW = (vw * cov) / cols;
        const cellH = (vh * cov) / rows;
        // la trame n'est pas une grille : chaque tirage a sa taille (0.62 a 1.42
        // d'une cellule). C'est la mosaïque irrégulière du schéma de Sujee :
        // un grand bloc, des moyens, des petits, et le plan du fond qui passe
        // dans les vides.
        const dense = l === 0 || l === LAYERS - 1; // départ plein, fond bouché

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cell = r * cols + c;
            const key = l * 100 + cell;
            // des trous seulement dans les coins : on voit les nappes suivantes
            const coin = (r === 0 || r === rows - 1) && (c === 0 || c === cols - 1);
            if (!dense && coin && rnd(key, 2) < 0.55) continue;

            // décalage d'une demi-cellule d'une nappe à l'autre : les écarts de la nappe
            // de devant ne s'alignent plus sur ceux de la nappe de derrière, donc on la voit
            const shiftX = l % 2 === 0 ? 0 : 0.5;
            const shiftY = l % 3 === 0 ? 0 : 0.34;
            // chaque tirage a sa propre profondeur : plus de « mur » plan.
            // la première nappe ne part que vers l'arrière, sinon des tirages
            // seraient déjà en train de s'ouvrir au premier écran
            const jitter =
              l === 0
                ? -(0.2 + rnd(key, 8) * 0.8) * STEP * 0.45
                : (rnd(key, 8) - 0.5) * STEP * 0.4;
            const z = layerZ + jitter + ((rows - 1) / 2 - r) * cellH * 0.35;

            // compensation PLEINE de la distance : chaque nappe est agrandie dans
            // la même proportion que son éloignement, donc elle occupe la totalité
            // du cadre à l'écran. Sans ça les plans du fond se tassaient au centre
            // dans un timbre-poste noir. Le garde-fou de taille (plus bas) empêche
            // ensuite une image de dépasser la moitié de l'écran à l'approche.


            // taille propre à chaque tirage : la trame respire, rien n'est aligné
            const scale = 0.84 + rnd(key, 13) * 0.52;
            const tileW = cellW * scale;
            const tileH = tileW / 1.5; // 3:2 strict, la hauteur découle de la largeur
            const w2 = tileW;
            const h2 = tileH;
            const geo = new THREE.PlaneGeometry(w2, h2);

            // recadrage "cover" de l'image dans la tuile, cuit dans les UV
            const imgAspect = 1.5; // sources recadrées en 3:2 exact
            const tileAspect = w2 / h2;
            const rx = tileAspect > imgAspect ? 1 : tileAspect / imgAspect;
            const ry = tileAspect > imgAspect ? imgAspect / tileAspect : 1;
            const ox = (1 - rx) / 2 + (rnd(key, 1) - 0.5) * (1 - rx) * 0.55;
            const oy = (1 - ry) / 2 + (rnd(key, 5) - 0.5) * (1 - ry) * 0.55;
            const uv = geo.attributes.uv as THREE.BufferAttribute;
            for (let v = 0; v < uv.count; v++) {
              uv.setXY(v, uv.getX(v) * rx + ox, uv.getY(v) * ry + oy);
            }
            uv.needsUpdate = true;

            const { mat, blur } = makeMaterial();
            const mesh = new THREE.Mesh(geo, mat);
            mesh.userData.slot = Math.floor(rnd(key, 9) * COUNT);

            const x =
              (c - (cols - 1) / 2 + shiftX) * cellW +
              (rnd(key, 4) - 0.5) * cellW * 0.38;
            const y =
              ((rows - 1) / 2 - r + shiftY) * cellH +
              (rnd(key, 6) - 0.5) * cellH * 0.34;

            // chaque tirage est légèrement pivoté sur lui-même : aucun n'est
            // présenté parfaitement à plat face à la caméra, c'est ce qui donnait
            // l'impression de "photos en pleine face"
            const baseRotY = (rnd(key, 10) - 0.5) * 1.1;
            const baseRotZ = (rnd(key, 12) - 0.5) * 0.34;

            // charnière sur le bord intérieur : le tirage s'ouvre comme une porte
            // charnière sur le bord extérieur : le panneau s'écarte du centre,
            // la caméra passe dans le couloir resté vide et ne traverse jamais
            // une photo, même quand le tirage est devenu grand.
            const side = x >= 0 ? 1 : -1;
            const pivot = new THREE.Group();
            // z local : le groupe de la nappe porte déjà son layerZ
            pivot.position.set(x + (side * w2) / 2, y, z - layerZ);
            mesh.position.set((-side * w2) / 2, 0, 0);
            mesh.rotation.y = baseRotY;
            mesh.rotation.x = (rnd(key, 11) - 0.5) * 0.34;
            mesh.rotation.z = baseRotZ;
            pivot.add(mesh);

            const sha = new THREE.Mesh(shadowGeo, shadowMat);
            if (window.location.search.includes("noshadow2")) sha.visible = false;
            sha.scale.set(w2 * 1.14, h2 * 1.14, 1);
            sha.position.set(w2 * 0.11, -h2 * 0.1, -0.45);
            sha.renderOrder = -1;
            mesh.add(sha);

            lg.add(pivot);
            tiles.push({
              pivot,
              mesh,
              mat,
              z,
              layerZ,
              h2,
              layerScale: 1,
              baseX: x + (side * w2) / 2,
              baseY: y,
              baseRotY,
              baseRotZ,
              side,
              blur,
            });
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
    let lastOutro = -1;
    let lastHud = -1;

    const smooth = (v: number) => v * v * (3 - 2 * v); // ease-in-out doux
    const TAN_HALF_FOV = Math.tan((FOV / 2) * (Math.PI / 180));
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

      // la lumière suit l'avance pour garder des ombres nettes
      if (!lowPower) {
        key.position.set(camZ + 5, 10, camZ + 18);
        key.target.position.set(0, -1, camZ - 30);
        key.target.updateMatrixWorld();
        side.position.set(34, 4, camZ + 2);
      }

      // le plan de mise au point voyage avec la caméra, 14 unités devant elle
      const focusZ = camZ - 14;
      // le cadrage de chaque nappe est recalculé à sa distance réelle : elle garde
      // la même emprise à l'écran, donc les colonnes extérieures restent dans le
      // cadre. C'est ce qui supprime le tas d'images au centre.
      const REF_D = START_D / 1.15;
      const ls: number[] = [];
      for (let li = 0; li < layerGroups.length; li++) {
        const dL = Math.max(0.4, camZ - (layerGroups[li].userData.layerZ as number));
        // grossissement léger à l'approche (0.7) : la nappe grandit un peu mais
        // ne remplit jamais l'écran
        const s = Math.min(2.6, Math.max(0.3, Math.pow(dL / REF_D, 0.62)));
        layerGroups[li].scale.setScalar(s);
        ls.push(s);
      }
      let openMax = 0;
      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const d = camZ - tile.z; // distance devant la caméra

        // ---- ouverture : la tuile pivote pour laisser passer la caméra ----
        // la nappe commence à s'ouvrir de loin : on voit les tirages pivoter
        // sur le côté bien avant que l'objectif ne les touche
        // ouverture étalée sur OPEN_FROM - OPEN_FULL unités : le tirage se met de
        // profil bien avant que l'objectif ne l'atteigne, donc il ne "pop" plus
        const open = clamp01((OPEN_FROM - d) / (OPEN_FROM - OPEN_FULL));
        const ease = Number.isFinite(FORCE_OPEN)
          ? FORCE_OPEN
          : open * open * (3 - 2 * open);
        // vraie charnière : le tirage pivote autour de son bord intérieur et
        // s'efface parce qu'il devient de profil, pas parce qu'on baisse son opacité
        tile.pivot.rotation.y = ease * 1.58 * tile.side;
        if (ease > openMax) openMax = ease;
        tile.pivot.position.x = tile.baseX + ease * 1.3 * tile.side;
        tile.pivot.position.z = tile.z - tile.layerZ + ease * 1.1;

        // ---- garde-fou de taille à l'écran ----
        // une image ne dépasse jamais 50 % de la hauteur de l'écran (sinon elle
        // écrase tout quand la caméra arrive) et ne descend jamais sous 16 %
        // (sinon le fond se troue). L'échelle est corrigée à chaque frame, donc
        // ça marche à toutes les distances, quel que soit l'espacement des nappes.
        if (d > 0.5) {
          const visibleH = 2 * d * TAN_HALF_FOV;
          tile.layerScale = ls[Math.round(-tile.layerZ / STEP)] ?? 1;
          const frac = (tile.h2 * tile.layerScale) / visibleH;
          if (frac > 0.5) tile.mesh.scale.setScalar(0.5 / frac);
          else if (frac < 0.16)
            tile.mesh.scale.setScalar(Math.min(2.8, 0.16 / frac));
          else tile.mesh.scale.setScalar(1);
        }

        // pas de fondu à l'approche : le tirage reste pleinement opaque
        const intro = reduce ? 1 : clamp01((t - 0.1) / 0.9);
        tile.mat.opacity = tile.mat.map ? intro : 0;
        tile.mesh.visible = tile.mat.opacity > 0.004;

        // ---- profondeur de champ PAR NAPPE (layer blur) ----
        // la mise au point est posée 14 unités devant la caméra, sur la nappe
        // qu'elle aborde. Une nappe entière partage le même flou : c'est un effet
        // de plan, pas un flou par image qui rendait tout mou.
        const rel = Math.abs(tile.layerZ - focusZ) / 52;
        const defocus = Math.min(1, rel);
        tile.blur.value =
          FORCE_BLUR >= 0 ? FORCE_BLUR : defocus * defocus * 0.055;

        // perspective aérienne : les nappes du fond perdent de la lumière
        // chute de lumière franche : une nappe à 60 unités est presque éteinte
        const dim = 1 - 0.72 * clamp01((d - 13) / 50);
        tile.mat.color.setScalar(dim);
        tile.mat.emissiveIntensity = 0.36 * dim;
      }

      renderer.render(scene, camera);

      const nextLevel = Math.max(
        0,
        Math.min(LAYERS - 1, Math.round((START_D - camZ) / STEP)),
      );
      // sortie du mur : les derniers 10 % de la travée éteignent la paroi pour
      // que la coupe vers la vidéo se fasse dans le noir, pas sur une photo
      const heroEl = (el.closest(".hero") as HTMLElement | null) ?? el;
      // le titre du hero s'efface dès qu'on entre dans la paroi : la traversée
      // doit rester une image, pas un titre collé dessus pendant onze écrans
      const hud = 1 - clamp01((p - 0.05) / 0.14);
      const outro = clamp01((p - 0.88) / 0.11);
      if (Math.abs(outro - lastOutro) > 0.004 || Math.abs(hud - lastHud) > 0.004) {
        lastOutro = outro;
        lastHud = hud;
        heroEl.style.setProperty("--outro", outro.toFixed(3));
        heroEl.style.setProperty("--hud", hud.toFixed(3));
      }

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
          blurMax: +Math.max(...tiles.map((x) => x.blur.value)).toFixed(4),
          openMax: +openMax.toFixed(2),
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
