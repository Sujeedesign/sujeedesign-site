"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  ACTORS,
  DEFAULT_FORMAT,
  DEFAULT_FRAMING,
  FORMATS,
  FORMAT_BY_KEY,
  FRAMINGS,
  FRAMING_BY_KEY,
  IMAGE_MODEL,
  LOCKED_BLOCKS,
  actorDraft,
  buildPrompt,
  buildSubjectFromDraft,
  warningsFor,
  type Actor,
  type FormatKey,
  type FramingKey,
} from "./keyartV3";
import { KeyArtPlate } from "./KeyArtPlate";
import { useKeyArtLang } from "./KeyArtLang";
import styles from "./PromptsKeyArt.module.css";

const STORAGE_KEY = "keyart-v4-sujet";

type Draft = {
  nom: string;
  faceRef: boolean;
  traits: string;
  outfit: string;
  posture: string;
  background: string;
};

type Copied = "prompt" | null;

const DRAFT_VIDE: Draft = {
  nom: "",
  faceRef: false,
  traits: "",
  outfit: "",
  posture: "",
  background: "",
};

/** Brouillon de démonstration : le premier acteur de la série. */
const DRAFT_DEMO: Draft = actorDraft(ACTORS[0]!);

/**
 * Pictogramme de cadrage : une silhouette de face, coupée à l'endroit exact que
 * décrit le prompt. L'échelle change d'un cadrage à l'autre, la caméra non.
 */
const FRAMING_FIGURE: Record<FramingKey, { scale: number; feet: number }> = {
  wide: { scale: 0.25, feet: 48 },
  american: { scale: 0.56, feet: 80 },
  waist: { scale: 0.74, feet: 102 },
  close: { scale: 1.18, feet: 132 },
  full: { scale: 0.42, feet: 50 },
};

function FramingGlyph({ framing }: { framing: FramingKey }) {
  const uid = useId().replace(/:/g, "");
  const { scale, feet } = FRAMING_FIGURE[framing];
  const stroke = 1.5 / scale;

  return (
    <svg
      viewBox="0 0 48 56"
      className={styles.glyph}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={`clip-${uid}`}>
          <rect x="0.75" y="0.75" width="46.5" height="54.5" rx="2.5" />
        </clipPath>
      </defs>

      <rect
        x="0.75"
        y="0.75"
        width="46.5"
        height="54.5"
        rx="2.5"
        className={styles.glyphFrame}
      />

      <g clipPath={`url(#clip-${uid})`}>
        {framing === "wide" ? (
          <>
            <path d="M0.5 37h47" className={styles.glyphGround} />
            <path d="M5 37V28h7v9M33 37v-6h9v6" className={styles.glyphSet} />
          </>
        ) : null}

        {framing === "full" ? (
          <path d="M0.5 51h47" className={styles.glyphGround} />
        ) : null}

        {framing === "close" ? (
          <>
            <path d="M3 16h9v14H3zM36 12h9v18h-9z" className={styles.glyphSet} />
            <path d="M0.5 34h47" className={styles.glyphGround} />
          </>
        ) : null}

        <g transform={`translate(24 ${feet}) scale(${scale})`}>
          <circle
            cx="0"
            cy="-88"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
          />
          <path
            d="M-11 -76h22l2 36h-26z"
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinejoin="round"
          />
          <path
            d="M-11 -74l-6 28M11 -74l6 28"
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
          />
          <path
            d="M-6 -40v38M6 -40v38"
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

export function KeyArtComposer() {
  const { lang, c } = useKeyArtLang();
  const [framing, setFraming] = useState<FramingKey>(DEFAULT_FRAMING);
  const [format, setFormat] = useState<FormatKey>(DEFAULT_FORMAT);
  const [draft, setDraft] = useState<Draft>(DRAFT_VIDE);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [copied, setCopied] = useState<Copied>(null);
  const [promptOpen, setPromptOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const brut = window.localStorage.getItem(STORAGE_KEY);
      const parsed = brut ? (JSON.parse(brut) as Draft) : null;
      if (parsed && typeof parsed.nom === "string") {
        setDraft({ ...DRAFT_VIDE, ...parsed });
      } else {
        // Premier passage : la démo doit marcher toute seule, Copier compris.
        setDraft(DRAFT_DEMO);
      }
    } catch {
      // stockage indisponible : le composeur reste utilisable, on montre la démo
      setDraft(DRAFT_DEMO);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function editDraft(patch: Partial<Draft>) {
    setDraft((current) => {
      const next = { ...current, ...patch };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // quota ou mode privé : on continue sans persistance
      }
      return next;
    });
  }

  function resetDraft() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // stockage indisponible : rien à effacer
    }
    setDraft(DRAFT_VIDE);
    setCopied(null);
  }

  const nom = draft.nom.trim();
  /** Sans nom ni traits, il n'y a pas de sujet : on n'exporte pas un prompt vide. */
  const hasSubject = nom.length > 0 || draft.traits.trim().length > 0;

  const subject = useMemo(
    () =>
      buildSubjectFromDraft({
        nom,
        traits: draft.traits,
        outfit: draft.outfit,
        posture: draft.posture,
      }),
    [nom, draft.traits, draft.outfit, draft.posture],
  );

  const prompt = useMemo(
    () =>
      buildPrompt({
        format,
        framing,
        subject,
        background: draft.background,
        faceRef: draft.faceRef,
      }),
    [format, framing, subject, draft.background, draft.faceRef],
  );

  const warnings = useMemo(
    () => warningsFor({ format, framing, subject, background: draft.background }),
    [format, framing, subject, draft.background],
  );

  const formatInfo = FORMAT_BY_KEY(format);
  const framingInfo = FRAMING_BY_KEY(framing);

  const actor: Actor = useMemo(
    () => ({
      id: "sujet",
      nom: nom || c.composer.emptyName,
      role: draft.faceRef ? c.composer.roleFace : c.composer.roleFree,
      scene: draft.background ? draft.background.slice(0, 60) : c.composer.emptyScene,
      traits: draft.traits,
      outfit: draft.outfit,
      posture: draft.posture,
      background: draft.background,
      subject,
      accent: "#E09FC0",
      silhouette: "neutral",
      image: "",
    }),
    [nom, draft, subject, c],
  );

  async function copy(text: string, kind: Copied) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("clipboard indisponible");
      }
      setCopied(kind);
    } catch {
      const zone = document.createElement("textarea");
      zone.value = text;
      zone.setAttribute("readonly", "");
      zone.style.position = "fixed";
      zone.style.opacity = "0";
      document.body.appendChild(zone);
      zone.select();
      document.execCommand("copy");
      document.body.removeChild(zone);
      setCopied(kind);
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 2000);
  }

  function download() {
    const base = (nom || "sujet")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const blob = new Blob([prompt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = `prompt-keyart-${base}-${framing}-${format.replace(":", "x")}.txt`;
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);
    URL.revokeObjectURL(url);
  }

  const blocs = prompt.trimEnd().split("\n\n");

  return (
    <div className={styles.shell}>
      <div className={styles.grid}>
        <div className={styles.controls}>
          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>00</span>
              <span className={styles.stepTitle}>{c.composer.refStep}</span>
              <span className={styles.stepHint}>@Image1</span>
            </legend>
            <div className={styles.refRow}>
              <img
                className={styles.refThumb}
                src="/assets/keyart/reference.jpg"
                alt={c.composer.refAlt}
                width={1200}
                height={1200}
                loading="lazy"
              />
              <div className={styles.refText}>
                <p className={styles.refLead}>
                  {c.composer.refLead.split("@Image1")[0]}
                  <b>@Image1</b>
                  {c.composer.refLead.split("@Image1")[1]}
                </p>
                <p className={styles.stepNote}>{c.composer.refNote}</p>
                <a
                  className={styles.stepDl}
                  href="/assets/keyart/reference.jpg"
                  download="key-art-reference.jpg"
                >
                  {c.composer.refDl}
                </a>
              </div>
            </div>
          </fieldset>

          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>01</span>
              <span className={styles.stepTitle}>{c.composer.subjectStep}</span>
              <span className={styles.stepHint}>{c.composer.subjectHint}</span>
            </legend>
            <label className={styles.field}>
              <span>{c.composer.nameLabel}</span>
              <input
                type="text"
                value={draft.nom}
                onChange={(event) => editDraft({ nom: event.target.value })}
                placeholder={c.composer.namePlaceholder}
              />
            </label>

            <label className={styles.check}>
              <input
                type="checkbox"
                checked={draft.faceRef}
                onChange={(event) => editDraft({ faceRef: event.target.checked })}
              />
              <span>
                {c.composer.faceCheck.split("@Image2")[0]}
                <b>@Image2</b>
                {c.composer.faceCheck.split("@Image2")[1]}
              </span>
            </label>

            <p className={styles.stepNote}>{c.composer.faceNote}</p>

            <button type="button" className={styles.reset} onClick={resetDraft}>
              {c.composer.reset}
            </button>
          </fieldset>

          <details
            className={styles.adjust}
            open={detailsOpen}
            onToggle={(event) => setDetailsOpen(event.currentTarget.open)}
          >
            <summary>
              <span className={styles.stepNum}>+</span>
              <span className={styles.stepTitle}>{c.composer.adjust}</span>
              <span className={styles.stepHint}>{c.composer.adjustHint}</span>
            </summary>
            <div className={styles.adjustBody}>
              <label className={styles.field}>
                <span>{c.composer.traitsLabel}</span>
                <input
                  type="text"
                  value={draft.traits}
                  onChange={(event) => editDraft({ traits: event.target.value })}
                  placeholder={c.composer.traitsPlaceholder}
                />
              </label>
              <label className={styles.field}>
                <span>{c.composer.outfitLabel}</span>
                <input
                  type="text"
                  value={draft.outfit}
                  onChange={(event) => editDraft({ outfit: event.target.value })}
                  placeholder={c.composer.outfitPlaceholder}
                />
              </label>
              <label className={styles.field}>
                <span>{c.composer.postureLabel}</span>
                <input
                  type="text"
                  value={draft.posture}
                  onChange={(event) => editDraft({ posture: event.target.value })}
                  placeholder={c.composer.posturePlaceholder}
                />
              </label>
              <label className={styles.field}>
                <span>{c.composer.bgLabel}</span>
                <textarea
                  rows={3}
                  value={draft.background}
                  onChange={(event) => editDraft({ background: event.target.value })}
                  placeholder={c.composer.bgPlaceholder}
                />
              </label>
              <p className={styles.adjustFoot}>{c.composer.adjustFoot}</p>
            </div>
          </details>

          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>02</span>
              <span className={styles.stepTitle}>{c.composer.framingStep}</span>
              <span className={styles.stepHint}>{c.composer.framingHint}</span>
            </legend>
            <div className={styles.framings}>
              {FRAMINGS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`${styles.option} ${framing === item.key ? styles.optionOn : ""}`}
                  aria-pressed={framing === item.key}
                  onClick={() => setFraming(item.key)}
                >
                  <FramingGlyph framing={item.key} />
                  <span className={styles.optionLabel}>{c.composer.framings[item.key].label}</span>
                  <span className={styles.optionMeta}>{item.distance}</span>
                </button>
              ))}
            </div>
            <p className={styles.stepNote}>{c.composer.framingNote}</p>
          </fieldset>

          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>03</span>
              <span className={styles.stepTitle}>{c.composer.formatStep}</span>
              <span className={styles.stepHint}>{c.composer.formatHint}</span>
            </legend>
            <div className={styles.formats}>
              {FORMATS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`${styles.format} ${format === item.key ? styles.formatOn : ""}`}
                  aria-pressed={format === item.key}
                  onClick={() => setFormat(item.key)}
                >
                  <span
                    className={styles.ratio}
                    style={{ aspectRatio: String(item.ratio) }}
                    aria-hidden="true"
                  />
                  <span className={styles.optionLabel}>{c.composer.formats[item.key]}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className={styles.promptCard}>
            <div className={styles.promptHead}>
              <div>
                <p className={styles.promptKicker}>{c.composer.promptKicker}</p>
                <p className={styles.promptCount}>
                  {prompt.length.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB")}{" "}
                  {c.composer.promptCount} · {IMAGE_MODEL} · {c.composer.promptLock}
                </p>
              </div>
              <div className={styles.promptActions}>
                <button
                  type="button"
                  className={styles.copy}
                  onClick={() => copy(prompt, "prompt")}
                  disabled={!hasSubject}
                >
                  {copied === "prompt" ? c.composer.copied : c.composer.copy}
                </button>
                <button
                  type="button"
                  className={styles.download}
                  onClick={download}
                  disabled={!hasSubject}
                >
                  .txt
                </button>
              </div>
            </div>

            {!hasSubject && (
              <p className={styles.promptHint}>{c.composer.hint}</p>
            )}

            <button
              type="button"
              className={styles.mobileToggle}
              aria-expanded={promptOpen}
              onClick={() => setPromptOpen((open) => !open)}
            >
              {promptOpen ? c.composer.hide : c.composer.show}
            </button>

            <pre className={`${styles.promptPre} ${promptOpen ? styles.promptOpen : ""}`}>
              {blocs.map((bloc, index) => {
                const variable = /^(FORMAT|FRAMING|SUBJECT|BACKGROUND):/.test(bloc);
                const final = bloc === "No text, no logo.";
                return (
                  <span
                    key={`${index}-${bloc.slice(0, 12)}`}
                    className={
                      variable ? styles.blocVar : final ? styles.blocFinal : styles.blocLocked
                    }
                  >
                    {bloc}
                    {index < blocs.length - 1 ? "\n\n" : "\n"}
                  </span>
                );
              })}
            </pre>
          </div>

          <ul className={styles.warnings}>
            {warnings.map((warning) => (
              <li
                key={warning.id}
                className={warning.ton === "attention" ? styles.warnHot : styles.warnInfo}
              >
                {warning.texte}
              </li>
            ))}
          </ul>

          <p className={styles.socleLink}>
            <span aria-hidden="true">🔒</span> {c.composer.socleLink}{" "}
            <a href="#socle">{c.composer.socleLinkCta}</a>
          </p>

          <div className={styles.legend}>
            <p className={styles.legendTitle}>{c.composer.legendTitle}</p>
            <ul>
              {LOCKED_BLOCKS.map((bloc) => (
                <li key={bloc.key}>{bloc.label}</li>
              ))}
            </ul>
            <p className={styles.legendFoot}>{c.composer.legendFoot}</p>
          </div>
        </div>

        <aside className={styles.preview} aria-label={c.composer.previewAria}>
          <div
            className={styles.plate}
            style={
              {
                "--ratio": String(formatInfo.ratio),
                aspectRatio: String(formatInfo.ratio),
              } as CSSProperties
            }
          >
            <KeyArtPlate
              actor={actor}
              framing={framing}
              format={format}
              label={`${c.composer.plateLabel}: ${actor.nom}, ${c.composer.framings[framing].label}, ${format}.`}
              idPrefix="composer"
            />
            <div className={styles.plateTop}>
              <span>{c.composer.plateKicker}</span>
              <span>
                {format} · {c.composer.framings[framing].short}
              </span>
            </div>
            <div className={styles.plateBottom}>
              <span className={styles.plateName}>{actor.nom}</span>
              <span className={styles.plateRole}>{actor.role}</span>
            </div>
          </div>
          <p className={styles.plateCaption}>{c.composer.plateNote}</p>
        </aside>
      </div>
    </div>
  );
}
