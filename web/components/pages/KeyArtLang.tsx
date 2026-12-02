"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { CONTENT, DEFAULT_LANG, LANGS, type Copy, type Lang } from "./keyartContent";
import styles from "./PromptsKeyArt.module.css";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang, persist?: boolean) => void;
  c: Copy;
};

const LangContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = "keyart-lang";

function readInitialLang(): Lang {
  if (typeof window === "undefined") return DEFAULT_LANG;
  try {
    const asked = new URLSearchParams(window.location.search).get("lang");
    if (asked === "fr" || asked === "en") return asked;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "en") return stored;
  } catch {
    // stockage ou URL indisponibles : on reste sur la langue par défaut
  }
  return DEFAULT_LANG;
}

export function KeyArtLangProvider({ children }: { children: React.ReactNode }) {
  // Le rendu serveur part toujours de l'anglais : pas de décalage d'hydratation,
  // et la page a un contenu lisible même sans JavaScript.
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const initial = readInitialLang();
    if (initial !== DEFAULT_LANG) setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang, persist = false) => {
    setLangState(next);
    if (!persist) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (next === DEFAULT_LANG) url.searchParams.delete("lang");
      else url.searchParams.set("lang", next);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // mode privé : la bascule reste valable pour la session
    }
  }, []);

  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, c: CONTENT[lang] }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useKeyArtLang(): LangContextValue {
  const value = useContext(LangContext);
  if (!value) throw new Error("useKeyArtLang doit être utilisé dans KeyArtLangProvider");
  return value;
}

function FlagFR() {
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <rect width="20" height="40" fill="#002395" />
      <rect x="20" width="20" height="40" fill="#fff" />
      <rect x="40" width="20" height="40" fill="#ED2939" />
    </svg>
  );
}

function FlagEN() {
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="9" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="7" />
    </svg>
  );
}

/**
 * Sélecteur de langue flottant.
 * Au survol d'un drapeau, la page bascule immédiatement ; au clic, le choix est
 * mémorisé et l'URL reçoit ?lang=fr. Le survol seul ne s'écrit pas dans l'URL.
 */
export function KeyArtLangSwitch() {
  const { lang, setLang, c } = useKeyArtLang();

  // Le bandeau de consentement est fixe en bas d'écran : sur mobile, on remonte
  // le sélecteur de sa hauteur pour qu'il ne passe pas dessous.
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const banner = document.getElementById("cookie-banner");
      const rect = banner ? banner.getBoundingClientRect() : null;
      // Hauteur à réserver sous le sélecteur : le bandeau occupe le bas de l'écran.
      const lift =
        rect && rect.height > 0 && rect.top < window.innerHeight - 8
          ? window.innerHeight - rect.top + 8
          : 0;
      root.style.setProperty("--keyart-lang-lift", `${Math.round(lift)}px`);
    };
    const queue = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(sync);
    };
    sync();
    const observer = new MutationObserver(queue);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    window.addEventListener("resize", queue);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", queue);
      if (frame) window.cancelAnimationFrame(frame);
      root.style.removeProperty("--keyart-lang-lift");
    };
  }, []);

  return (
    <div className={styles.langSwitch} role="group" aria-label={c.sw.label}>
      {LANGS.map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          className={`${styles.langBtn} ${lang === item ? styles.langBtnOn : ""}`}
          aria-pressed={lang === item}
          aria-label={c.sw[item]}
          title={c.sw[item]}
          onClick={() => setLang(item, true)}
          onMouseEnter={() => setLang(item)}
          onFocus={() => setLang(item)}
        >
          {item === "fr" ? <FlagFR /> : <FlagEN />}
          <span className={styles.langCode} aria-hidden="true">
            {item.toUpperCase()}
          </span>
        </button>
      ))}
    </div>
  );
}
