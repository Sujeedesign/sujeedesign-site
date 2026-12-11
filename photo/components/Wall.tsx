"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const COUNT = 16;
const URLS = Array.from({ length: COUNT }, (_, i) => `/photos/t${i + 1}.jpg`);
const FOV = 54;
const LAYERS = 4;
const STEP = 17; // écart moyen entre deux nappes (chaque tirage est ensuite décalé)
const START_D = 12; // recul initial : la première nappe remplit l'écran
// la caméra s arrête 21,5 unités avant la dernière nappe : on termine sur un mur
// de photos encore fermées, pas sur du noir
const END_D = 12;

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

    gTileColor = vec4( sampledDiffuseColor.rgb * shade, 1.0 );
    diffuseColor *= vec4( sampledDiffuseColor.rgb * shade, sampledDiffuseColor.a );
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
      const nextCols = isNarrow ? 2 : 3;
      if (nextCols === cols) return;

      tiles.forEach((t) => {
        group.remove(t.pivot);
        t.mesh.geometry.dispose();
        t.mat.dispose();
      });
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
        // une nappe lointaine est physiquement plus large : elle reste visible
        // dans le champ, donc dans les écarts de la nappe de devant
        // la nappe du fond n'est plus énorme : f compense déjà la distance
        const cov = 1; // toutes les nappes ont la même taille réelle : la perspective suffit
        const cellW = (vw * cov) / cols;
        const cellH = (vh * cov) / rows;
        // format unique : paysage 3:2 exactement. La hauteur se déduit de la largeur,
        // la tuile ne remplit donc plus la cellule : on respire entre les rangées.
        const baseW = cellW * 0.9;
        const focusCol = Math.round((cols - 1) / 2);
        const focusRow = Math.round((rows - 1) / 2);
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
            const shiftY = l % 2 === 0 ? 0 : 0.5;
            // chaque tirage a sa propre profondeur : plus de « mur » plan.
            // la première nappe ne part que vers l'arrière, sinon des tirages
            // seraient déjà en train de s'ouvrir au premier écran
            // la première nappe ne part que vers l'arrière (sinon des tirages
            // s'ouvrent déjà au premier écran), la dernière non plus (sinon le
            // dernier tableau serait troué quand la caméra s'arrête devant)
            const jitter =
              l === 0 || l === LAYERS - 1
                ? -rnd(key, 8) * 2.4
                : (rnd(key, 8) - 0.5) * 3.2;
            const z = layerZ + jitter + ((rows - 1) / 2 - r) * cellH * 0.35;

            // physique : un tirage deux fois plus loin doit être deux fois plus grand
            // pour occuper la même surface à l'écran. C'est ce qui garde l'écran couvert
            // tout en laissant chaque image à sa vraie distance.
            // la compensation de distance est partielle (exposant 0.55) : physiquement
            // juste, mais une compensation pleine fait des tuiles lointaines de 6x la
            // taille écran et multiplie l'overdraw par 20
            // AUCUNE compensation : les tirages ont tous la même taille réelle et
            // reculent avec la perspective. C'est la physique honnête : une nappe
            // lointaine paraît plus petite, et quand la caméra arrive dessus elle
            // reprend exactement la place de la précédente. Compenser la distance
            // faisait des tirages de 30 unités qui remplissaient l'écran : on avait
            // l'impression d'être dans la photo.
            // compensation par NAPPE (et non par tirage) : chaque plan occupe
            // exactement le cadre quand la caméra l'aborde. Le bruit de profondeur
            // reste petit, sinon un tirage grossit plus que sa cellule et remplit
            // l'écran : on a l'impression d'entrer DANS la photo.
            const f = Math.min(6.5, Math.max(0.8, (START_D - layerZ) / START_D));

            // une image d'accroche par nappe, plus grande : l'œil a un point de chute
            const isFocus = c === focusCol && r === focusRow;
            const tileW = baseW * (isFocus ? 1.22 : 0.94);
            const tileH = tileW / 1.5;
            const w2 = tileW * f;
            const h2 = tileH * f;
            const geo = new THREE.PlaneGeometry(w2, h2);

            // recadrage "cover" de l'image dans la tuile, cuit dans les UV
            const imgAspect = 1.5; // les sources sont désormais en 3:2 exact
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

            // la grille reste une grille : seule la taille du tirage dépend de sa
            // distance. Multiplier aussi x et y par f écartait les tirages lointains
            // hors du cadre et laissait la moitié droite de l'écran vide.
            const x =
              (c - (cols - 1) / 2 + shiftX) * cellW +
              (rnd(key, 4) - 0.5) * cellW * 0.1;
            const y =
              ((rows - 1) / 2 - r + shiftY) * cellH +
              (rnd(key, 6) - 0.5) * cellH * 0.1;

            const baseRotY = (rnd(key, 10) - 0.5) * 0.06;
            const baseRotZ = (rnd(key, 12) - 0.5) * 0.025;

            // charnière sur le bord EXTÉRIEUR : le panneau s'ouvre vers l'extérieur,
            // sa partie libre s'écarte du centre. La caméra ne traverse jamais une photo,
            // elle passe dans le couloir laissé vide au milieu.
            const side = x >= 0 ? 1 : -1;
            const pivot = new THREE.Group();
            pivot.position.set(x + (side * w2) / 2, y, z);
            mesh.position.set((-side * w2) / 2, 0, 0);
            mesh.rotation.y = baseRotY;
            mesh.rotation.x = (rnd(key, 11) - 0.5) * 0.04;
            mesh.rotation.z = baseRotZ;
            pivot.add(mesh);

            const sha = new THREE.Mesh(shadowGeo, shadowMat);
            if (window.location.search.includes("noshadow2")) sha.visible = false;
            sha.scale.set(w2 * 1.14, h2 * 1.14, 1);
            sha.position.set(w2 * 0.11, -h2 * 0.1, -0.45);
            sha.renderOrder = -1;
            mesh.add(sha);

            group.add(pivot);
            tiles.push({
              pivot,
              mesh,
              mat,
              z,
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

      // la lumière suit l'avance pour garder des ombres nettes
      if (!lowPower) {
        key.position.set(camZ + 5, 10, camZ + 18);
        key.target.position.set(0, -1, camZ - 30);
        key.target.updateMatrixWorld();
        side.position.set(34, 4, camZ + 2);
      }

      let openMax = 0;
      for (let i = 0; i < tiles.length; i++) {
        const tile = tiles[i];
        const d = camZ - tile.z; // distance devant la caméra

        // ---- ouverture : la tuile pivote pour laisser passer la caméra ----
        // la nappe commence à s'ouvrir de loin : on voit les tirages pivoter
        // sur le côté bien avant que l'objectif ne les touche
        const open = clamp01((12.5 - d) / 10); // 0 loin, 1 quand la caméra arrive
        const ease = Number.isFinite(FORCE_OPEN)
          ? FORCE_OPEN
          : open * open * (3 - 2 * open);
        // vraie charnière extérieure : le tirage pivote vers l'extérieur et s'efface
        // parce qu'il devient de profil, pas parce qu'on baisse son opacité.
        // sa partie libre s'écarte du centre : le couloir de la caméra reste vide.
        tile.pivot.rotation.y = ease * 1.58 * tile.side;
        if (ease > openMax) openMax = ease;
        tile.pivot.position.x = tile.baseX + ease * 1.15 * tile.side;
        tile.pivot.position.z = tile.z + ease * 0.6;

        // pas de fondu à l'approche : le tirage reste pleinement opaque
        const intro = reduce ? 1 : clamp01((t - 0.1) / 0.9);
        tile.mat.opacity = tile.mat.map ? intro : 0;
        tile.mesh.visible = tile.mat.opacity > 0.004;

        // ---- profondeur de champ : net au premier plan, flou vers le fond ----
        // mise au point sur la nappe que la caméra aborde : tout ce qui est derrière se défait
        const defocus = clamp01((d - 12) / 26);
        tile.blur.value =
          FORCE_BLUR >= 0 ? FORCE_BLUR : defocus * defocus * 0.075;

        // perspective aérienne : les nappes du fond perdent de la lumière
        // chute de lumière franche : une nappe à 60 unités est presque éteinte
        const dim = 1 - 0.6 * clamp01((d - 12) / 60);
        tile.mat.color.setScalar(dim);
        tile.mat.emissiveIntensity = 0.36 * dim;
      }

      renderer.render(scene, camera);

      const nextLevel = Math.max(
        0,
        Math.min(LAYERS - 1, Math.round(p * (LAYERS - 1))),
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
          blurMax: +Math.max(...tiles.map((x) => x.blur.value)).toFixed(4),
          openMax: +openMax.toFixed(2),
          near: tiles
            .map((x) => ({ d: +(camZ - x.z).toFixed(1), op: +x.mat.opacity.toFixed(2) }))
            .sort((a, b) => a.d - b.d)
            .slice(0, 4),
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
