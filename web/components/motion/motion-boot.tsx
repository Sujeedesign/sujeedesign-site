"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Amorce de la couche Motion, hors chemin critique.
 *
 * `motion` (78 Ko bruts, ~25 Ko gzip) était tiré sur toutes les pages par
 * l'import statique de `site-motion` dans le layout : le chunk arrivait avec
 * l'hydratation et coûtait l'essentiel du Script Evaluation mesuré par
 * Lighthouse sur les fiches services. Il est désormais demandé après
 * l'événement `load`, au premier créneau de repos, donc après le premier rendu
 * et hors de la fenêtre où le TBT se calcule.
 *
 * Ce que ça ne casse pas : `site.js` (afterInteractive) révèle déjà les `.rv`
 * visibles par une transition CSS, l'état final est donc porté par le document
 * avant même l'arrivée du module. La couche Motion ne reprend que les blocs
 * qu'elle n'a pas trouvés déjà révélés, c'est-à-dire ceux sous la ligne de
 * flottaison.
 */

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function MotionBoot() {
  const pathname = usePathname();
  // La couche Motion n'apporte quelque chose que là où le markup a des blocs
  // qu'elle anime vraiment : hero de l'accueil, cartes de /realisations, fiche
  // projet (photo et voile). Sur les fiches services et les guides, `site.js`
  // révèle déjà les `.rv` en CSS : charger 26 Ko de JS au repos y coûtait du
  // Script Evaluation pour rien. Les routes hors de cette liste n'importent donc
  // jamais le chunk Motion.
  const enabled =
    pathname === "/" || pathname === "/realisations" || pathname.startsWith("/realisations/");

  useEffect(() => {
    if (!enabled) return;
    let dispose: (() => void) | undefined;
    let idleHandle: number | undefined;
    let timerHandle: number | undefined;
    let cancelled = false;

    const start = () => {
      idleHandle = undefined;
      timerHandle = undefined;
      if (cancelled) return;
      void import("./site-motion")
        .then((mod) => {
          if (cancelled) return;
          dispose = mod.startSiteMotion(pathname);
        })
        .catch(() => {
          /* couche décorative : son absence ne doit rien bloquer */
        });
    };

    const schedule = () => {
      if (cancelled) return;
      const w = window as IdleWindow;
      if (typeof w.requestIdleCallback === "function") {
        idleHandle = w.requestIdleCallback(start, { timeout: 2500 });
      } else {
        timerHandle = window.setTimeout(start, 1500);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      const w = window as IdleWindow;
      if (idleHandle !== undefined) w.cancelIdleCallback?.(idleHandle);
      if (timerHandle !== undefined) window.clearTimeout(timerHandle);
      dispose?.();
      dispose = undefined;
    };
  }, [pathname, enabled]);

  return null;
}
