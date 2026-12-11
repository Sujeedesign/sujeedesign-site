"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { copy, detectLocale, series, type Locale } from "@/lib/i18n";

const Experience = dynamic(() => import("./Experience"), { ssr: false });

const COUNT = 6;
const EASE = [0.76, 0, 0.24, 1] as const;

export default function Stage() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [endReached, setEndReached] = useState(false);
  const reduce = useReducedMotion();

  const progress = useRef(0);
  const firstCaption = useRef(true);
  const [portrait, setPortrait] = useState(false);

  useEffect(() => {
    setLocale(detectLocale());
    setPortrait(window.innerWidth / window.innerHeight < 0.85);
    setMounted(true);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      firstCaption.current = false;
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const saved = window.localStorage.getItem("photo-locale");
    if (saved === "fr" || saved === "en") setLocale(saved);
  }, [mounted]);

  const handleReady = useCallback(() => setReady(true), []);

  const changeLocale = useCallback((next: Locale) => {
    setLocale(next);
    window.localStorage.setItem("photo-locale", next);
    document.documentElement.lang = next;
  }, []);

  /** Le scroll pilote la caméra : on lisse la valeur pour éviter les à-coups. */
  useEffect(() => {
    if (!mounted) return;
    let raf = 0;
    let target = 0;
    let current = 0;

    let wasScrolled = false;
    let wasEnd = false;
    let prev = performance.now();

    // La position est relue à chaque frame : indépendant des évènements de scroll.
    const loop = (now: number) => {
      const dt = Math.min(0.12, Math.max(0.001, (now - prev) / 1000));
      prev = now;

      const zone = Math.max(1, 4 * window.innerHeight);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;

      target = Math.min(1, Math.max(0, y / zone));
      current += (target - current) * (1 - Math.exp(-dt * 9));
      progress.current = current;
      document.documentElement.style.setProperty("--progress", current.toFixed(4));

      const scrolled = y > 40;
      if (scrolled !== wasScrolled) {
        wasScrolled = scrolled;
        setScrolled(scrolled);
      }
      const end = y > maxScroll - window.innerHeight * 0.7;
      if (end !== wasEnd) {
        wasEnd = end;
        setEndReached(end);
      }

      raf = requestAnimationFrame(loop);
    };

    const onResize = () => setPortrait(window.innerWidth / window.innerHeight < 0.85);

    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [mounted]);

  const t = copy[locale];
  const serie = series[locale][index];
  const loaded = ready || reduce;

  return (
    <>
      {mounted && <Experience progress={progress} onIndex={setIndex} onReady={handleReady} portrait={portrait} />}

      <div className="scrim scrim-top" aria-hidden="true" />
      <div className="scrim scrim-bottom" aria-hidden="true" />

      {/* HUD */}
      <header className="hud">
        <a className="brand" href="/" aria-label="Sujee Design Photography">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-sujee.svg" alt="Sujee Design" width={112} height={28} />
        </a>
        <nav className="hud-right">
          <span className="hud-link muted" aria-hidden="true">
            {t.series}
          </span>
          <a className="hud-link" href="mailto:contact@sujeedesign.com">
            {t.contact}
          </a>
          <div className="lang" role="group" aria-label="Langue / Language">
            <button
              type="button"
              onClick={() => changeLocale("fr")}
              aria-pressed={locale === "fr"}
              className={locale === "fr" ? "on" : ""}
            >
              FR
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => changeLocale("en")}
              aria-pressed={locale === "en"}
              className={locale === "en" ? "on" : ""}
            >
              EN
            </button>
          </div>
        </nav>
      </header>

      {/* Légende courante */}
      <div className="caption">
        <AnimatePresence mode="wait">
          <motion.div
            key={index + locale}
            initial={
              firstCaption.current ? false : reduce ? { opacity: 0 } : { opacity: 0, y: 14 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduce ? 0.15 : 0.6, ease: EASE }}
          >
            <div className="counter">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i />
              <span className="dim">{String(COUNT).padStart(2, "0")}</span>
            </div>
            <h1 className="title">{serie.titre}</h1>
            <p className="meta">{serie.lieu}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Invitation au scroll */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            className="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span>{t.scroll}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rail" aria-hidden="true">
        <div className="rail-bar" />
      </div>

      <div className="track" aria-hidden="true" />

      {/* Fin de traversée */}
      <section className={`end ${endReached ? "in" : ""}`} aria-hidden={!endReached}>
        <p className="end-kicker">
          {t.availability} · {t.year}
        </p>
        <h2>
          <a href="mailto:contact@sujeedesign.com">{t.write}</a>
        </h2>
        <p className="end-meta">
          <a href="mailto:contact@sujeedesign.com">contact@sujeedesign.com</a>
          <span aria-hidden="true">·</span>
          <a href="https://www.instagram.com/sujeedesign" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </p>
        <p className="end-legal">© {new Date().getFullYear()} Sujee Design</p>
      </section>

      {/* Ouverture */}
      <div className={`intro ${loaded && mounted ? "gone" : ""}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-sujee.svg" alt="" width={148} height={37} />
      </div>

    </>
  );
}
