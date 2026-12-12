"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { categories, copy, detectLocale, type Locale } from "@/lib/i18n";
import Shoot from "./Shoot";

const Wall = dynamic(() => import("./Wall"), { ssr: false });

const EASE = [0.76, 0, 0.24, 1] as const;
const LEVELS = 5;

export default function Stage() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [mounted, setMounted] = useState(false);
  const [level, setLevel] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    setLocale(detectLocale());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const saved = window.localStorage.getItem("photo-locale");
    if (saved === "fr" || saved === "en") {
      setLocale(saved);
      document.documentElement.lang = saved;
    }
  }, [mounted]);

  const changeLocale = useCallback((next: Locale) => {
    setLocale(next);
    window.localStorage.setItem("photo-locale", next);
    document.documentElement.lang = next;
  }, []);

  const t = copy[locale];
  const cats = categories[locale];

  const fadeIn = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, ease: EASE, delay },
        };

  return (
    <>
      <header className="hud">
        <a className="brand" href="#top" aria-label="Sujee Design Photography">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-sujee.svg" alt="Sujee Design" width={112} height={28} />
        </a>
        <nav className="nav">
          <a href="#series">{t.nav.series}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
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

      <section className="hero" id="top">
        <div className="hero__pin">
          {mounted && <Wall onLevel={setLevel} />}
          <div className="hero__veil" aria-hidden="true" />

          {/* sortie du mur : la paroi s'éteint dans le noir avant la vidéo */}
          <div className="hero__outro" aria-hidden="true" />

          <div className="hero__in">
            <motion.h1 className="headline" {...fadeIn(0.15)}>
              <span>{t.headline[0]}</span>
              <em>{t.headline[1]}</em>
            </motion.h1>
            <motion.ul className="rubriques" {...fadeIn(0.35)}>
              {t.rubriques.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </motion.ul>
          </div>

          <div className="hero__level mono" aria-hidden="true">
            <span>{String(level + 1).padStart(2, "0")}</span>
            <i>
              <b style={{ transform: `scaleX(${(level + 1) / LEVELS})` }} />
            </i>
            <span>{String(LEVELS).padStart(2, "0")}</span>
          </div>

          <div className="hero__cue">
            <motion.div className="hero__scroll" {...fadeIn(0.5)}>
              <span>{t.scroll}</span>
              <i aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </section>

      <Shoot locale={locale} />

      <section className="index" id="series">
        <div className="index__head">
          <span className="mono">{t.indexTitle}</span>
          <span className="mono">{t.indexRange}</span>
        </div>

        {cats.map((c, i) => (
          <div className="cat" key={c.nom}>
            <span className="cat__n mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="cat__t">{c.nom}</span>
            <span className="cat__c mono">{t.images(c.compte)}</span>
          </div>
        ))}

        <p className="index__note mono">{t.indexNote}</p>
      </section>

      <section className="about" id="about">
        <span className="mono">{t.aboutTitle}</span>
        <p>{t.about}</p>
      </section>

      <footer className="contact" id="contact">
        <div className="contact__l">
          <span className="mono">{t.contactTitle}</span>
          <a className="mail" href={`mailto:${t.email}`}>
            {t.email}
          </a>
        </div>
        <div className="contact__r mono">
          <span>
            {t.availability}
            <br />
            {t.year}
          </span>
        </div>
      </footer>

      <div className="legal mono">
        <span>© 2026 Sujee Design</span>
        <span>{t.place}</span>
        <span>{t.rights}</span>
      </div>
    </>
  );
}
