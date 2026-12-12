"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import type { Locale } from "@/lib/i18n";
import { copy } from "@/lib/i18n";

const POSTER = "/media/sujee-shoot-poster.jpg";
const VIDEO = "/media/sujee-shoot.mp4";

/**
 * Fin de la traversée du mur : la vidéo du déclic.
 *
 * Scène noire, cadre 16:9, et une vidéo dont la tête de lecture suit le scroll
 * (scrub). Tant que la vidéo n'est pas fournie, le poster tient le rôle : il
 * avance lentement au scroll pour que la section ne soit jamais figée.
 */
export default function Shoot({ locale }: { locale: Locale }) {
  const t = copy[locale].shoot;
  const section = useRef<HTMLElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(false);
  const reduce = useReducedMotion();

  // progression : de l'instant où la scène se colle en haut à celui où elle se
  // décroche. C'est exactement la durée de la prise de vue.
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  const targetTime = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    targetTime.current = v;
  });

  useEffect(() => {
    const v = video.current;
    if (!v) return;

    // les événements média peuvent arriver avant l'hydratation : React ne les
    // verrait jamais. On écoute en natif et on relit l'état déjà chargé.
    const onLoaded = () => setReady(true);
    const onFail = () => setMissing(true);
    v.addEventListener("loadeddata", onLoaded);
    v.addEventListener("canplay", onLoaded);
    v.addEventListener("error", onFail);
    if (v.readyState >= 2) setReady(true);
    const probe = window.setTimeout(() => {
      if (!v.duration && (v.error || v.networkState === 3)) setMissing(true);
    }, 1500);

    // si la page s'ouvre déjà sur la section (ancre, rechargement au milieu),
    // la tête de lecture doit partir de la bonne image, pas de zéro
    let cur = scrollYProgress.get() * Math.max(0, (v.duration || 0) - 0.05);

    let raf = 0;
    let inView = false;
    let last = performance.now();

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      // lissage indépendant du taux de rafraîchissement : sur une machine lente
      // la vidéo suivait le scroll avec un tiers de retard
      const dt = Math.min(0.12, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!inView || reduce) return;
      const dur = v.duration;
      if (!dur || Number.isNaN(dur)) return;
      // on garde une petite marge : la dernière image reste affichée au lieu de
      // tomber sur un écran noir de fin d'encodage
      const goal = targetTime.current * Math.max(0, dur - 0.05);
      cur += (goal - cur) * (1 - Math.exp(-dt * 16));
      if (Math.abs(goal - cur) < 0.004) cur = goal;
      if (v.readyState >= 2 && !v.seeking && Math.abs(v.currentTime - cur) > 0.02) {
        try {
          v.currentTime = cur;
        } catch {
          /* Safari peut refuser un seek pendant le chargement : on retente */
        }
      }
    };
    raf = requestAnimationFrame(tick);

    // Safari iOS n'accepte de seeker qu'après une lecture : on amorce une fois
    // (muet + inline), puis on remet en pause immédiatement.
    const unlock = () => {
      v.play()
        .then(() => v.pause())
        .catch(() => {});
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });

    // le fichier ne part qu'à l'approche de la section : la traversée du mur
    // ne doit pas payer le téléchargement de la vidéo
    let armed = false;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView && !armed) {
          armed = true;
          v.preload = "auto";
          if (v.readyState === 0) v.load();
        }
      },
      { rootMargin: "60% 0px" },
    );
    io.observe(v);

    return () => {
      window.clearTimeout(probe);
      v.removeEventListener("loadeddata", onLoaded);
      v.removeEventListener("canplay", onLoaded);
      v.removeEventListener("error", onFail);
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, [reduce]);

  // poster : léger push-in, comme une ouverture de diaphragme
  const posterScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const titleIn = useTransform(scrollYProgress, [0.02, 0.16], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.02, 0.16], [24, 0]);
  const titleOut = useTransform(scrollYProgress, [0.84, 0.96], [1, 0.25]);
  const hintOut = useTransform(scrollYProgress, [0.0, 0.09], [1, 0]);
  const hudOpacity = useTransform<number, number>(
    [titleIn, titleOut],
    ([a, b]) => a * b,
  );
  const bar = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));

  return (
    <section
      className="shoot"
      id="shoot"
      ref={section}
      aria-labelledby="shoot-title"
      data-video={ready ? "ready" : missing ? "poster" : "loading"}
    >
      <div className="shoot__pin">
        <div className="shoot__stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            className="shoot__media"
            src={POSTER}
            alt="Sujee Design, appareil photo en main, avant le déclic"
            style={{ scale: reduce ? 1 : posterScale }}
            draggable={false}
          />
          <video
            ref={video}
            className="shoot__media shoot__video"
            src={VIDEO}
            poster={POSTER}
            muted
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-hidden={!ready}
            style={{
              opacity: ready ? 1 : 0,
              transition: "opacity 700ms cubic-bezier(0.76,0,0.24,1)",
            }}
          />
          <span className="shoot__vignette" aria-hidden="true" />
        </div>

        <motion.div
          className="shoot__hud"
          style={{ opacity: hudOpacity, y: reduce ? 0 : titleY }}
        >
          <span className="mono shoot__kicker">{t.kicker}</span>
          <h2 className="shoot__title" id="shoot-title">
            {t.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className="shoot__sub">{t.sub}</p>
          <a className="shoot__cta mono" href={`mailto:${copy[locale].email}`}>
            {t.cta}
          </a>
        </motion.div>

        <motion.span className="mono shoot__hint" style={{ opacity: hintOut }}>
          {t.hint}
        </motion.span>

        <div className="shoot__bar" aria-hidden="true">
          <motion.i style={{ scaleX: bar }} />
        </div>
      </div>
    </section>
  );
}
