"use client";

import { useState } from "react";
import styles from "./PromptsKeyArt.module.css";

/**
 * Bouton de copie du prompt. Le presse-papier moderne est tenté d'abord ;
 * s'il est refusé (contexte non sécurisé, permission bloquée), on retombe sur
 * une sélection cachée et `execCommand("copy")`, qui reste supporté partout.
 */
export function PromptCopy({
  text,
  label = "Copier le prompt",
}: {
  text: string;
  label?: string;
}) {
  const [etat, setEtat] = useState<"idle" | "ok" | "err">("idle");

  async function copier() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("clipboard indisponible");
      }
      setEtat("ok");
    } catch {
      try {
        const zone = document.createElement("textarea");
        zone.value = text;
        zone.setAttribute("readonly", "");
        zone.style.position = "fixed";
        zone.style.opacity = "0";
        document.body.appendChild(zone);
        zone.select();
        document.execCommand("copy");
        document.body.removeChild(zone);
        setEtat("ok");
      } catch {
        setEtat("err");
      }
    }
    window.setTimeout(() => setEtat("idle"), 2400);
  }

  return (
    <button type="button" className={styles.copyBtn} onClick={copier} aria-live="polite">
      {etat === "ok" ? "Copié" : etat === "err" ? "Copie refusée, sélectionnez le texte" : label}
    </button>
  );
}
