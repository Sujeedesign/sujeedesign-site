"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  ACTORS,
  CUSTOM_ID,
  DEFAULT_FORMAT,
  DEFAULT_FRAMING,
  FORMATS,
  FORMAT_BY_KEY,
  FRAMINGS,
  FRAMING_BY_KEY,
  LOCKED_BLOCKS,
  buildPrompt,
  buildSubject,
  warningsFor,
  type Actor,
  type FormatKey,
  type FramingKey,
} from "./keyartV3";
import { KeyArtPlate } from "./KeyArtPlate";
import styles from "./PromptsKeyArt.module.css";

const STORAGE_KEY = "keyart-v3-acteur";

type Genre = "femme" | "homme" | "personne";

type Draft = {
  nom: string;
  genre: Genre;
  reference: boolean;
  traits: string;
  outfit: string;
  posture: string;
  background: string;
};

type Copied = "prompt" | null;

const DRAFT_VIDE: Draft = {
  nom: "",
  genre: "personne",
  reference: false,
  traits: "",
  outfit: "",
  posture: "",
  background: "",
};

function draftFrom(actor: Actor): Draft {
  return {
    nom: actor.nom,
    genre: "personne",
    reference: false,
    traits: actor.traits,
    outfit: actor.outfit,
    posture: actor.posture,
    background: actor.background,
  };
}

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
  const [actorId, setActorId] = useState<string>("ajith");
  const [framing, setFraming] = useState<FramingKey>(DEFAULT_FRAMING);
  const [format, setFormat] = useState<FormatKey>(DEFAULT_FORMAT);
  const [draft, setDraft] = useState<Draft>(() => draftFrom(ACTORS[0] as Actor));
  const [saved, setSaved] = useState<Draft | null>(null);
  const [copied, setCopied] = useState<Copied>(null);
  const [promptOpen, setPromptOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [refName, setRefName] = useState("");
  const [refUrl, setRefUrl] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const brut = window.localStorage.getItem(STORAGE_KEY);
      if (brut) {
        const parsed = JSON.parse(brut) as Draft;
        if (parsed && typeof parsed.traits === "string") setSaved(parsed);
      }
    } catch {
      // stockage indisponible : le composeur reste utilisable
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const baseActor = ACTORS.find((a) => a.id === actorId);
  const isCustom = actorId === CUSTOM_ID;

  const actor: Actor = useMemo(() => {
    if (baseActor) return baseActor;
    return {
      ...(ACTORS[0] as Actor),
      id: CUSTOM_ID,
      nom: draft.nom.trim() || "Votre acteur",
      role: "Personnage libre",
      scene: draft.background ? draft.background.slice(0, 60) : "Décor à définir",
      traits: draft.traits,
      outfit: draft.outfit,
      posture: draft.posture,
      background: draft.background,
      subject: buildSubject(draft),
      silhouette: draft.genre === "femme" ? "gown" : "neutral",
    };
  }, [baseActor, draft]);

  const subject = isCustom
    ? buildSubject({
        traits: [
          draft.nom.trim(),
          draft.reference ? "the person in Image 2" : "",
          draft.traits,
        ]
          .filter(Boolean)
          .join(", "),
        outfit: draft.outfit,
        posture: draft.posture,
      })
    : actor.subject;
  const background = draft.background;

  const prompt = useMemo(
    () => buildPrompt({ format, framing, subject, background }),
    [format, framing, subject, background],
  );

  const warnings = useMemo(
    () => warningsFor({ format, framing, subject, background }),
    [format, framing, subject, background],
  );

  const formatInfo = FORMAT_BY_KEY(format);
  const framingInfo = FRAMING_BY_KEY(framing);

  function choisirReference(event: React.ChangeEvent<HTMLInputElement>) {
    const fichier = event.target.files?.[0];
    if (!fichier) return;
    setRefName(fichier.name);
    setRefUrl((ancienne) => {
      if (ancienne) URL.revokeObjectURL(ancienne);
      return URL.createObjectURL(fichier);
    });
  }

  function chooseActor(next: Actor) {
    setActorId(next.id);
    setDraft(draftFrom(next));
  }

  function editDraft(patch: Partial<Draft>) {
    setDraft((current) => {
      const next = { ...current, ...patch };
      if (actorId !== CUSTOM_ID) setActorId(CUSTOM_ID);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // quota ou mode privé : on continue sans persistance
      }
      setSaved(next);
      return next;
    });
  }

  function resetActor() {
    const base = ACTORS[0] as Actor;
    setActorId(base.id);
    setDraft(draftFrom(base));
    setPanelOpen(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setSaved(null);
  }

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
    const nom = (actor.nom || "acteur")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const blob = new Blob([prompt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = `prompt-keyart-${nom}-${framing}-${format.replace(":", "x")}.txt`;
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
              <span className={styles.stepHint}>obligatoire</span>
            </legend>
            <label className={styles.drop}>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={choisirReference}
              />
              <span className={styles.dropPlus} aria-hidden="true">
                +
              </span>
              <span className={styles.dropText}>
                <b>{refName || "Choisir une image de référence"}</b>
                <span>PNG, JPEG ou WebP. Elle sera l’Image 1 de la conversation.</span>
              </span>
            </label>
            {refUrl ? (
              <img className={styles.refThumb} src={refUrl} alt={`Référence jointe : ${refName}`} />
            ) : null}
            <p className={styles.stepNote}>
              Sans cette image, le socle n’a rien à échantillonner : la palette, le grain et la
              lumière partent à la dérive.
            </p>
            <a
              className={styles.stepDl}
              href="/assets/keyart/hero-reference.jpg"
              download="key-art-reference.jpg"
            >
              Télécharger la référence de la série
            </a>
          </fieldset>

          <fieldset className={styles.step}>
            <legend className={styles.stepHead}>
              <span className={styles.stepNum}>01</span>
              <span className={styles.stepTitle}>L’acteur</span>
              <span className={styles.stepHint}>3 livrés, 1 libre</span>
            </legend>
            <div className={styles.actors} data-count="4">
              {ACTORS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.actor} ${actorId === item.id ? styles.actorOn : ""}`}
                  aria-pressed={actorId === item.id}
                  onClick={() => chooseActor(item)}
                >
                  <span className={styles.actorTop}>
                    <span
                      className={styles.actorDot}
                      style={{ background: item.accent }}
                      aria-hidden="true"
                    />
                    <span className={styles.actorName}>{item.nom}</span>
                  </span>
                  <span className={styles.actorRole}>{item.role}</span>
                  <span className={styles.actorScene}>{item.scene}</span>
                </button>
              ))}
              <button
                type="button"
                className={`${styles.actor} ${isCustom ? styles.actorOn : ""}`}
                aria-pressed={isCustom}
                onClick={() => {
                  if (!isCustom) setDraft(saved ?? DRAFT_VIDE);
                  setActorId(CUSTOM_ID);
                  setPanelOpen(true);
                }}
              >
                <span className={styles.actorTop}>
                  <span className={styles.actorDot} style={{ background: "#E09FC0" }} aria-hidden="true" />
                  <span className={styles.actorName}>
                    {isCustom && draft.nom.trim() ? draft.nom : "Votre acteur"}
                  </span>
                  <span className={styles.actorFlag}>libre</span>
                </span>
                <span className={styles.actorRole}>Votre nom, votre genre, votre décor</span>
                <span className={styles.actorScene}>saisie gardée dans ce navigateur</span>
              </button>
            </div>
          </fieldset>

          <details
            className={styles.adjust}
            open={panelOpen}
            onToggle={(event) => setPanelOpen(event.currentTarget.open)}
          >
            <summary>
              <span className={styles.stepNum}>04</span>
              <span className={styles.stepTitle}>Ajuster le personnage</span>
              <span className={styles.stepHint}>nom, genre, traits</span>
            </summary>
            <div className={styles.adjustBody}>
              <div className={styles.fieldRow}>
                <label className={styles.field}>
                  <span>Nom de l’acteur</span>
                  <input
                    type="text"
                    value={draft.nom}
                    onChange={(event) => editDraft({ nom: event.target.value })}
                    placeholder="Le nom que vous voulez"
                  />
                </label>
                <label className={styles.field}>
                  <span>Genre</span>
                  <select
                    value={draft.genre}
                    onChange={(event) => editDraft({ genre: event.target.value as Genre })}
                  >
                    <option value="personne">Personne</option>
                    <option value="femme">Femme</option>
                    <option value="homme">Homme</option>
                  </select>
                </label>
              </div>

              <label className={styles.check}>
                <input
                  type="checkbox"
                  checked={draft.reference}
                  onChange={(event) => editDraft({ reference: event.target.checked })}
                />
                <span>
                  Une photo de la personne est jointe, en Image 2. L’aperçu la reprend dans le
                  sujet du prompt.
                </span>
              </label>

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
                  placeholder="black satin evening gown with a high slit"
                />
              </label>
              <label className={styles.field}>
                <span>Accessoire et posture</span>
                <input
                  type="text"
                  value={draft.posture}
                  onChange={(event) => editDraft({ posture: event.target.value })}
                  placeholder="slim black pistol held low along her thigh, mid-step"
                />
              </label>
              <label className={styles.field}>
                <span>Arrière-plan</span>
                <textarea
                  rows={3}
                  value={draft.background}
                  onChange={(event) => editDraft({ background: event.target.value })}
                />
              </label>
              <div className={styles.adjustFoot}>
                <p>Un champ vide disparaît avec sa virgule.</p>
                <button type="button" className={styles.linkBtn} onClick={resetActor}>
                  Revenir à Ajith Kumar
                </button>
              </div>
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
              <span className={styles.stepHint}>la série reste en 4:5</span>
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
                  {prompt.length.toLocaleString("fr-FR")} caractères · socle verrouillé
                </p>
              </div>
              <div className={styles.promptActions}>
                <button type="button" className={styles.copy} onClick={() => copy(prompt, "prompt")}>
                  {copied === "prompt" ? "Copié" : "Copier"}
                </button>
                <button type="button" className={styles.download} onClick={download}>
                  .txt
                </button>
              </div>
            </div>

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
            {!refUrl ? (
              <li className={styles.warnHot}>
                Référence manquante : joignez votre planche en Image 1 avant de générer, sinon le
                prompt ne tient pas.
              </li>
            ) : null}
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
            <span aria-hidden="true">🔒</span> Socle verrouillé : cinq blocs identiques d’un
            prompt à l’autre.{" "}
            <a href="#socle">Voir les dix blocs</a>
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
