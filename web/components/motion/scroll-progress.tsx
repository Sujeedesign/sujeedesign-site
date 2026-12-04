"use client";

import { useEffect, useRef } from "react";

/**
 * Filet de progression de lecture, 2 px, couleur d'accent.
 * Rendu en `scaleX` (composé par le GPU), lissé à la main via rAF pour éviter
 * le tremblement des roulettes de souris.
 *
 * Implémentation native plutôt que `useScroll` + `useSpring` : le site a un
 * conteneur de scroll atypique (`html { overflow-x: clip }`) et `useScroll`
 * restait bloqué à 0 sans jamais recevoir de progression.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "none";
      return;
    }

    let frame = 0;
    let running = false;
    let current = 0;
    let target = 0;

    const tick = () => {
      running = true;
      current += (target - current) * 0.16;
      if (Math.abs(target - current) < 0.0008) current = target;
      el.style.transform = `scaleX(${current.toFixed(4)})`;
      if (current !== target) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const read = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || doc.scrollTop) / max)) : 0;
      if (!running) frame = requestAnimationFrame(tick);
    };

    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="m-scrollbar" />;
}
