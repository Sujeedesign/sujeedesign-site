"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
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

function FramingGlyph({ framing }: { framing: FramingKey }) {
  const scale: Record<FramingKey, number> = {
    wide: 0.42,
    american: 0.78,
    waist: 1.05,
    close: 1.75,
    full: 0.62,
  };
  const s = scale[framing];
  return (
    <svg viewBox="0 0 44 52" className={styles.glyph} aria-hidden="true" focusable="false">
      <rect x="0.5" y="0.5" width="43" height="51" fill="none" stroke="currentColor" opacity="0.35" />
      <g transform={`translate(22 46) scale(${s})`} fill="currentColor">
        <circle cx="0" cy="-34" r="4.5" />
        <path d="M-5 -29 h10 l2 16 h-3 l-1.5 12 h-2.5 l-.5 -12 h-2 l-.5 12 h-2.5 l-1.5 -12 h-3 Z" />
      </g>
    </svg>
  );
}

export function KeyArtComposer() {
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
      nom: nom || "Votre sujet",
      role: draft.faceRef ? "Visage : @Image2" : "Sujet libre",
      scene: draft.background ? draft.background.slice(0, 60) : "Décor à définir",
      traits: draft.traits,
      outfit: draft.outfit,
      posture: draft.posture,
      background: draft.background,
      subject,
      accent: "#E09FC0",
      silhouette: "neutral",
      image: "",
    }),
    [nom, draft, subject],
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
              <span className={styles.stepTitle}>La référence</span>
              <span className={styles.stepHint}>@Image1</span>
            </legend>
            <div className={styles.refRow}>
              <img
                className={styles.refThumb}
                src="/assets/keyart/reference.jpg"
                alt="Référence de style de la série."
                width={1200}
                height={1200}
                loading="lazy"
              />
              <div className={styles.refText}>
                <p className={styles.refLead}>
                  Joignez cette image en <b>@Image1</b>, dans la même conversation que le prompt.
                </p>
                <p className={styles.stepNote}>
                  C’est elle que le socle échantillonne : palette, grain, lumière. Le prompt ne
                  décrit que la scène.
                </p>
                <a
                  className={styles.stepDl}
                  href="/assets/keyart/reference.jpg"
                  download="key-art-reference.jpg"
                >
                  Télécharger la référence
                </a>
              </div>
            </div>
          </fieldset>

          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>01</span>
              <span className={styles.stepTitle}>Le sujet</span>
              <span className={styles.stepHint}>un nom suffit</span>
            </legend>
            <label className={styles.field}>
              <span>Nom ou description du sujet</span>
              <input
                type="text"
                value={draft.nom}
                onChange={(event) => editDraft({ nom: event.target.value })}
                placeholder="Ex. Ajith Kumar, ou votre prénom"
              />
            </label>

            <label className={styles.check}>
              <input
                type="checkbox"
                checked={draft.faceRef}
                onChange={(event) => editDraft({ faceRef: event.target.checked })}
              />
              <span>
                Ma photo de visage est jointe en <b>@Image2</b>. Le prompt demande de reprendre la
                ressemblance.
              </span>
            </label>

            <p className={styles.stepNote}>
              Laissez vide pour un personnage inventé. Les deux images restent dans la
              conversation : rien à téléverser ici.
            </p>

            <button type="button" className={styles.reset} onClick={resetDraft}>
              Réinitialiser
            </button>
          </fieldset>

          <details
            className={styles.adjust}
            open={detailsOpen}
            onToggle={(event) => setDetailsOpen(event.currentTarget.open)}
          >
            <summary>
              <span className={styles.stepNum}>+</span>
              <span className={styles.stepTitle}>Préciser le personnage</span>
              <span className={styles.stepHint}>facultatif</span>
            </summary>
            <div className={styles.adjustBody}>
              <label className={styles.field}>
                <span>Traits du visage et des cheveux</span>
                <input
                  type="text"
                  value={draft.traits}
                  onChange={(event) => editDraft({ traits: event.target.value })}
                  placeholder="cheveux courts gris, barbe taillée"
                />
              </label>
              <label className={styles.field}>
                <span>Tenue</span>
                <input
                  type="text"
                  value={draft.outfit}
                  onChange={(event) => editDraft({ outfit: event.target.value })}
                  placeholder="white race suit with red collar"
                />
              </label>
              <label className={styles.field}>
                <span>Accessoire et posture</span>
                <input
                  type="text"
                  value={draft.posture}
                  onChange={(event) => editDraft({ posture: event.target.value })}
                  placeholder="helmet under one arm, standing still"
                />
              </label>
              <label className={styles.field}>
                <span>Arrière-plan</span>
                <textarea
                  rows={3}
                  value={draft.background}
                  onChange={(event) => editDraft({ background: event.target.value })}
                  placeholder="pit lane au crépuscule, voiture derrière"
                />
              </label>
              <p className={styles.adjustFoot}>Un champ vide disparaît avec sa virgule.</p>
            </div>
          </details>

          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>02</span>
              <span className={styles.stepTitle}>Le cadrage</span>
              <span className={styles.stepHint}>c’est la distance</span>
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
                  <span className={styles.optionLabel}>{item.label}</span>
                  <span className={styles.optionMeta}>{item.distance}</span>
                </button>
              ))}
            </div>
            <p className={styles.stepNote}>
              La caméra ne bouge pas : contre-plongée, dix à quinze degrés. Seule la distance change.
            </p>
          </fieldset>

          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>03</span>
              <span className={styles.stepTitle}>Le format</span>
              <span className={styles.stepHint}>le prompt sort en 4:5</span>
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
                  <span className={styles.optionLabel}>{item.label}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className={styles.promptCard}>
            <div className={styles.promptHead}>
              <div>
                <p className={styles.promptKicker}>Prompt assemblé</p>
                <p className={styles.promptCount}>
                  {prompt.length.toLocaleString("fr-FR")} caractères · {IMAGE_MODEL} · socle
                  verrouillé
                </p>
              </div>
              <div className={styles.promptActions}>
                <button
                  type="button"
                  className={styles.copy}
                  onClick={() => copy(prompt, "prompt")}
                  disabled={!hasSubject}
                >
                  {copied === "prompt" ? "Copié" : "Copier"}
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
              <p className={styles.promptHint}>Commence par un nom ou une description.</p>
            )}

            <button
              type="button"
              className={styles.mobileToggle}
              aria-expanded={promptOpen}
              onClick={() => setPromptOpen((open) => !open)}
            >
              {promptOpen ? "Masquer le prompt" : "Voir le prompt"}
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
            <span aria-hidden="true">🔒</span> Socle verrouillé : cinq blocs identiques d’un prompt
            à l’autre. <a href="#socle">Voir les dix blocs</a>
          </p>

          <div className={styles.legend}>
            <p className={styles.legendTitle}>Ce qui est verrouillé</p>
            <ul>
              {LOCKED_BLOCKS.map((bloc) => (
                <li key={bloc.key}>{bloc.label}</li>
              ))}
            </ul>
            <p className={styles.legendFoot}>
              Seuls le format, le cadrage, le sujet et l’arrière-plan changent.
            </p>
          </div>
        </div>

        <aside className={styles.preview} aria-label="Aperçu du prompt">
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
              label={`Aperçu de composition : ${actor.nom}, ${framingInfo.label}, format ${format}.`}
              idPrefix="composer"
            />
            <div className={styles.plateTop}>
              <span>Key art · aperçu</span>
              <span>
                {format} · {framingInfo.short}
              </span>
            </div>
            <div className={styles.plateBottom}>
              <span className={styles.plateName}>{actor.nom}</span>
              <span className={styles.plateRole}>{actor.role}</span>
            </div>
          </div>
          <p className={styles.plateCaption}>
            Aperçu de composition, pas l’image finale. Le prompt se lit dans la colonne de gauche.
          </p>
        </aside>
      </div>
    </div>
  );
}
