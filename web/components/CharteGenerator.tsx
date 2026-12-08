"use client";

/**
 * Générateur de charte graphique (outil O2).
 *
 * Tout se calcule dans le navigateur : aucune couleur, aucun logo, aucun texte
 * n'est envoyé à un serveur. Le logo reste dans un canvas local et n'est jamais
 * transmis. Les palettes sont dérivées de 1 à 3 couleurs de marque, les
 * contrastes sont mesurés avec la formule du WCAG 2.2, et l'export produit un
 * PNG de planche, un fichier de jetons CSS et un JSON utilisable en design
 * system.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./CharteGenerator.module.css";
import { trackEvent } from "@/lib/analytics";

type Swatch = { name: string; hex: string; ink: string };

type Pairing = {
  id: string;
  name: string;
  display: string;
  text: string;
  note: string;
};

/** Couleur d'un palier, avec repli : `noUncheckedIndexedAccess` est actif. */
function toneOf(list: Swatch[], index: number, fallback: string): string {
  return list[index]?.hex ?? fallback;
}

const DEFAULT_COLORS = ["#C9340F", "#0A0A0B", "#E8E2D6"];

const TONES = [
  { key: "50", light: 96, sat: 0.55 },
  { key: "100", light: 90, sat: 0.62 },
  { key: "200", light: 80, sat: 0.72 },
  { key: "300", light: 69, sat: 0.8 },
  { key: "400", light: 58, sat: 0.9 },
  { key: "500", light: 47, sat: 1 },
  { key: "600", light: 38, sat: 1 },
  { key: "700", light: 30, sat: 0.95 },
  { key: "800", light: 22, sat: 0.88 },
  { key: "900", light: 15, sat: 0.8 },
];

const TYPE_PAIRINGS: Pairing[] = [
  {
    id: "grotesque",
    name: "Grotesque net",
    display: "'Bricolage Grotesque', system-ui, sans-serif",
    text: "'Space Grotesk', system-ui, sans-serif",
    note: "Titres à forte personnalité, texte courant sans friction. Le choix du site du studio.",
  },
  {
    id: "mixte",
    name: "Contraste éditorial",
    display: "'Bricolage Grotesque', Georgia, serif",
    text: "'Space Grotesk', system-ui, sans-serif",
    note: "Titres larges et un peu serrés, texte plus sobre : lisible sur de longues pages.",
  },
  {
    id: "technique",
    name: "Technique, mono en accent",
    display: "'Space Grotesk', system-ui, sans-serif",
    text: "'Space Mono', ui-monospace, monospace",
    note: "À réserver aux marques produit : le mono fatigue en paragraphe long.",
  },
];

function clamp(n: number, min = 0, max = 255): number {
  return Math.min(max, Math.max(min, n));
}

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((v) => clamp(Math.round(v)).toString(16).padStart(2, "0")).join("").toUpperCase();
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rr) h = ((gg - bb) / d + (gg < bb ? 6 : 0)) / 6;
  else if (max === gg) h = ((bb - rr) / d + 2) / 6;
  else h = ((rr - gg) / d + 4) / 6;
  return [h * 360, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hh = ((h % 360) + 360) % 360 / 360;
  if (s === 0) {
    const v = Math.round(l * 255);
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return [
    Math.round(channel(hh + 1 / 3) * 255),
    Math.round(channel(hh) * 255),
    Math.round(channel(hh - 1 / 3) * 255),
  ];
}

function luminance(hex: string): number {
  const rgb = hexToRgb(hex) ?? [0, 0, 0];
  const [r = 0, g = 0, b = 0] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function readableInk(background: string): string {
  return ratio(background, "#0A0A0B") >= ratio(background, "#FFFFFF") ? "#0A0A0B" : "#FFFFFF";
}

function buildScale(hex: string): Swatch[] {
  const [r0 = 0, g0 = 0, b0 = 0] = hexToRgb(hex) ?? [0, 0, 0];
  const [h, s, l] = rgbToHsl(r0, g0, b0);
  return TONES.map((tone) => {
    const value = rgbToHex(...hslToRgb(h, Math.min(1, s * tone.sat), tone.light / 100));
    return { name: tone.key, hex: value, ink: readableInk(value) };
  });
}

function badge(value: number): { label: string; level: "ok" | "mid" | "low" } {
  if (value >= 7) return { label: `AAA ${value.toFixed(1)}:1`, level: "ok" };
  if (value >= 4.5) return { label: `AA ${value.toFixed(1)}:1`, level: "ok" };
  if (value >= 3) return { label: `AA grand ${value.toFixed(1)}:1`, level: "mid" };
  return { label: `Échec ${value.toFixed(1)}:1`, level: "low" };
}

export function CharteGenerator() {
  const [brandName, setBrandName] = useState("Ma marque");
  const [colors, setColors] = useState<string[]>(DEFAULT_COLORS);
  const [pairing, setPairing] = useState(TYPE_PAIRINGS[0]?.id ?? "grotesque");
  const [logoNote, setLogoNote] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const started = useRef(false);

  const scales = useMemo(() => colors.map((c) => buildScale(c)), [colors]);
  const currentPairing: Pairing = TYPE_PAIRINGS.find((p) => p.id === pairing) ?? TYPE_PAIRINGS[0]!;

  const ink = "#0A0A0B";
  const paper = "#FFFFFF";
  // La couleur affichée comme « principale » est celle saisie, pas le palier 500 :
  // c'est elle qui porte le bouton, donc c'est elle qu'on mesure.
  const base = hexToRgb(colors[0] ?? "") ? (colors[0] as string) : "#C9340F";
  const baseDeep = scales[0]?.[7]?.hex ?? "#8F2409";
  const baseLight = scales[0]?.[1]?.hex ?? "#F7DDD6";
  const neutral = scales[1] ?? buildScale("#0A0A0B");

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      trackEvent("charte_generateur_ouvert", { page: "/ressources/generateur-charte-graphique" });
    }
  }, []);

  const setColor = (index: number, value: string) => {
    setColors((prev) => prev.map((c, i) => (i === index ? value.toUpperCase() : c)));
  };

  const pickLogo = async (file: File | undefined) => {
    if (!file) return;
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    const size = 64;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(bitmap, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;
    const buckets = new Map<string, number>();
    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3] ?? 0;
      if (alpha < 200) continue;
      const r = data[i] ?? 0;
      const g = data[i + 1] ?? 0;
      const b = data[i + 2] ?? 0;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      if (max > 246 && min > 240) continue; // fond blanc
      if (max < 18) continue; // aplat noir
      if (max - min < 12) continue; // gris neutres
      const key = [r, g, b].map((v) => Math.round(v / 24) * 24).join(",");
      buckets.set(key, (buckets.get(key) ?? 0) + 1);
    }
    const top = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
    if (!top.length) {
      setLogoNote("Aucune couleur franche détectée dans ce fichier. Saisissez les codes à la main.");
      return;
    }
    const picked = top.map(([key]) => {
      const [r = 0, g = 0, b = 0] = key.split(",").map(Number);
      return rgbToHex(r, g, b);
    });
    setColors([0, 1, 2].map((i) => picked[i] ?? DEFAULT_COLORS[i] ?? "#0A0A0B"));
    setLogoNote(`Couleurs relevées sur le logo : ${picked.join(" · ")}. Vérifiez-les à l'œil, une photo ou un JPEG compressé peut décaler le ton.`);
    trackEvent("charte_logo_importe", { couleurs: picked.length });
  };

  const download = (name: string, url: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
  };

  const exportCss = () => {
    const lines = [":root {"];
    scales.forEach((scale, i) => {
      const label = i === 0 ? "brand" : i === 1 ? "neutral" : "accent";
      scale.forEach((s) => lines.push(`  --${label}-${s.name}: ${s.hex};`));
    });
    lines.push(`  --font-display: ${currentPairing.display};`);
    lines.push(`  --font-text: ${currentPairing.text};`);
    lines.push("}");
    const blob = new Blob([lines.join("\n")], { type: "text/css" });
    download("charte-jetons.css", URL.createObjectURL(blob));
    trackEvent("charte_export", { format: "css" });
  };

  const exportJson = () => {
    const payload = {
      nom: brandName,
      genere: new Date().toISOString().slice(0, 10),
      couleurs: {
        brand: Object.fromEntries((scales[0] ?? []).map((s) => [s.name, s.hex])),
        neutral: Object.fromEntries(neutral.map((s) => [s.name, s.hex])),
        accent: scales[2] ? Object.fromEntries(scales[2].map((s) => [s.name, s.hex])) : undefined,
      },
      typographie: { display: currentPairing.display, texte: currentPairing.text },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    download("charte-jetons.json", URL.createObjectURL(blob));
    trackEvent("charte_export", { format: "json" });
  };

  const exportPng = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = 1600;
    const H = 2000;
    canvas.width = W;
    canvas.height = H;
    ctx.fillStyle = "#F7F7F5";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = ink;
    ctx.font = "700 74px 'Bricolage Grotesque', system-ui, sans-serif";
    ctx.fillText(brandName || "Ma marque", 80, 150);
    ctx.font = "400 24px 'Space Mono', monospace";
    ctx.fillStyle = "#5B5B55";
    ctx.fillText("CHARTE GRAPHIQUE · PALETTE ET TYPOGRAPHIE", 80, 200);
    ctx.fillRect(80, 230, W - 160, 2);

    let y = 300;
    scales.forEach((scale, i) => {
      const label = i === 0 ? "Couleur principale" : i === 1 ? "Neutres" : "Accent";
      ctx.fillStyle = "#5B5B55";
      ctx.font = "400 22px 'Space Mono', monospace";
      ctx.fillText(label.toUpperCase(), 80, y - 18);
      const w = (W - 160) / scale.length;
      scale.forEach((s, idx) => {
        ctx.fillStyle = s.hex;
        ctx.fillRect(80 + idx * w, y, w, 140);
        ctx.fillStyle = s.ink;
        ctx.font = "500 18px 'Space Mono', monospace";
        ctx.fillText(s.name, 80 + idx * w + 12, y + 26);
        ctx.fillText(s.hex, 80 + idx * w + 12, y + 132);
      });
      y += 220;
    });

    ctx.fillStyle = "#5B5B55";
    ctx.font = "400 22px 'Space Mono', monospace";
    ctx.fillText("TYPOGRAPHIE", 80, y - 18);
    ctx.fillStyle = ink;
    ctx.font = `700 96px ${currentPairing.display}`;
    ctx.fillText("Titre de marque", 80, y + 100);
    ctx.font = `400 34px ${currentPairing.text}`;
    ctx.fillStyle = "#2A2A28";
    const sample =
      "Le texte courant porte l'essentiel du message : il doit rester lisible à 16 pixels, sur mobile, en plein soleil.";
    const words = sample.split(" ");
    let line = "";
    let ly = y + 170;
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > W - 200) {
        ctx.fillText(line, 80, ly);
        ly += 50;
        line = w;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, 80, ly);

    ctx.fillStyle = base;
    ctx.fillRect(80, H - 220, 320, 84);
    ctx.fillStyle = ratio(base, "#FFFFFF") >= 4.5 ? "#FFFFFF" : ink;
    ctx.font = `500 28px ${currentPairing.text}`;
    ctx.fillText("Prendre rendez-vous", 110, H - 166);
    ctx.fillStyle = "#5B5B55";
    ctx.font = "400 20px 'Space Mono', monospace";
    ctx.fillText("sujeedesign.com · planche générée dans le navigateur", 80, H - 90);

    download("charte-graphique.png", canvas.toDataURL("image/png"));
    trackEvent("charte_export", { format: "png" });
  }, [brandName, scales, neutral, currentPairing, base]);

  return (
    <div className={styles.tool}>
      <div className={styles.grid}>
        <div className={styles.controls}>
          <label className={styles.field}>
            <span>Nom de la marque</span>
            <input value={brandName} onChange={(e) => setBrandName(e.target.value)} maxLength={40} />
          </label>

          {[0, 1, 2].map((i) => (
            <div className={styles.colorRow} key={i}>
              <label>
                <span>{i === 0 ? "Couleur principale" : i === 1 ? "Couleur neutre ou sombre" : "Accent"}</span>
                <input
                  type="text"
                  value={colors[i]}
                  onChange={(e) => setColor(i, e.target.value)}
                  spellCheck={false}
                  maxLength={7}
                />
              </label>
              <input
                type="color"
                aria-label={`Sélecteur ${i + 1}`}
                value={hexToRgb(colors[i] ?? "") ? colors[i] : "#000000"}
                onChange={(e) => setColor(i, e.target.value.toUpperCase())}
              />
            </div>
          ))}

          <div className={styles.logoBox}>
            <button type="button" className={styles.ghost} onClick={() => fileRef.current?.click()}>
              Relever les couleurs d&apos;un logo
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/svg+xml,image/webp"
              className={styles.srOnly}
              onChange={(e) => pickLogo(e.target.files?.[0])}
            />
            <p className={styles.hint}>
              PNG, JPG, SVG ou WebP. Le fichier est lu dans votre navigateur puis oublié : rien n&apos;est envoyé.
            </p>
            {logoNote ? <p className={styles.note}>{logoNote}</p> : null}
          </div>

          <fieldset className={styles.pairings}>
            <legend>Paire typographique</legend>
            {TYPE_PAIRINGS.map((p) => (
              <label key={p.id} className={styles.pairing}>
                <input type="radio" name="pairing" checked={pairing === p.id} onChange={() => setPairing(p.id)} />
                <span>
                  <strong style={{ fontFamily: p.display }}>{p.name}</strong>
                  <em>{p.note}</em>
                </span>
              </label>
            ))}
          </fieldset>

          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={exportPng}>
              Télécharger la planche PNG
            </button>
            <button type="button" className={styles.ghost} onClick={exportCss}>
              Jetons CSS
            </button>
            <button type="button" className={styles.ghost} onClick={exportJson}>
              Jetons JSON
            </button>
          </div>
        </div>

        <div className={styles.preview} aria-live="polite">
          <div className={styles.board}>
            <div className={styles.boardTop}>
              <div>
                <p className={styles.kicker}>Charte graphique</p>
                <h3 style={{ fontFamily: currentPairing.display }}>{brandName || "Ma marque"}</h3>
              </div>
              <span className={styles.logoDot} style={{ background: base }} />
            </div>

            {scales.map((scale, i) => (
              <div className={styles.scale} key={i}>
                <p className={styles.scaleLabel}>
                  {i === 0 ? "Couleur principale" : i === 1 ? "Neutres" : "Accent"}
                </p>
                <div className={styles.swatches}>
                  {scale.map((s) => (
                    <div key={s.name} className={styles.swatch} style={{ background: s.hex, color: s.ink }}>
                      <b>{s.name}</b>
                      <span>{s.hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className={styles.typeDemo} style={{ fontFamily: currentPairing.text }}>
              <p className={styles.specimen} style={{ fontFamily: currentPairing.display }}>
                Une marque se reconnaît avant d&apos;être lue.
              </p>
              <p>
                Cette planche fixe les couleurs et les deux rôles typographiques. Le reste, la mise en page,
                les images, le ton, vient après — et ne devrait jamais improviser une troisième graisse de
                caractère.
              </p>
              <div className={styles.demoRow}>
                <span className={styles.btn} style={{ background: base, color: ratio(base, "#FFFFFF") >= 4.5 ? "#FFFFFF" : ink }}>
                  Prendre rendez-vous
                </span>
                <span className={styles.btnGhost} style={{ borderColor: baseDeep, color: baseDeep }}>
                  Voir les réalisations
                </span>
              </div>
            </div>

            <div className={styles.contrastBox}>
              <p className={styles.scaleLabel}>Contrastes vérifiés, WCAG 2.2</p>
              <ul>
                <li>
                  <span>Texte principal sur fond clair</span>
                  <em className={styles[`lv_${badge(ratio(ink, paper)).level}`]}>
                    {badge(ratio(ink, paper)).label}
                  </em>
                </li>
                <li>
                  <span>Texte blanc sur la couleur principale</span>
                  <em className={styles[`lv_${badge(ratio("#FFFFFF", base)).level}`]}>
                    {badge(ratio("#FFFFFF", base)).label}
                  </em>
                </li>
                <li>
                  <span>Texte foncé sur le ton 100</span>
                  <em className={styles[`lv_${badge(ratio(ink, baseLight)).level}`]}>
                    {badge(ratio(ink, baseLight)).label}
                  </em>
                </li>
                <li>
                  <span>Texte secondaire sur fond clair</span>
                  <em className={styles[`lv_${badge(ratio(toneOf(neutral, 7, "#4A4A43"), paper)).level}`]}>
                    {badge(ratio(toneOf(neutral, 7, "#4A4A43"), paper)).label}
                  </em>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <canvas ref={canvasRef} className={styles.srOnly} aria-hidden="true" />
    </div>
  );
}
