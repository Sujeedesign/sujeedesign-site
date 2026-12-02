"use client";

import { useRef, useState } from "react";
import styles from "./PromptsKeyArt.module.css";

/** Copie et téléchargement d'un prompt donné, sans dépendance au composeur. */
export function PromptCopyButton({
  text,
  filename,
  label = "Copier le prompt",
  variant = "solid",
}: {
  text: string;
  filename: string;
  label?: string;
  variant?: "solid" | "ghost";
}) {
  const [ok, setOk] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copier() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("clipboard indisponible");
      }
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
    }
    setOk(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOk(false), 2000);
  }

  function telecharger() {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = filename;
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);
    URL.revokeObjectURL(url);
  }

  return (
    <div className={styles.copyRow}>
      <button
        type="button"
        className={variant === "ghost" ? styles.copyGhost : styles.copySolid}
        onClick={copier}
      >
        {ok ? "Copié" : label}
      </button>
      <button type="button" className={styles.copyFile} onClick={telecharger}>
        Télécharger
      </button>
    </div>
  );
}
