"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Réarme les apparitions au scroll après une navigation interne.
 *
 * `site.js` et `anim.js` sont chargés une seule fois par le layout : lors d'un
 * clic sur un `<Link>` Next, ils ne se réexécutent pas et les blocs `.rv` de la
 * nouvelle page restent à `opacity: 0` (page qui semble vide). Ce composant
 * observe les nouveaux `.rv` à chaque changement de route.
 *
 * Il porte aussi le fondu d'entrée `.route-fade` (voir `anim.css`) sur le
 * conteneur `app/template.tsx` : l'animation ne doit pas jouer au premier
 * chargement, où elle retarde le LCP, mais seulement sur les navigations
 * client.
 */
export function RevealOnRoute() {
  const pathname = usePathname();
  const premierRendu = useRef(true);

  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false;
    } else {
      const page = document.querySelector<HTMLElement>(".page-fade");
      const mouvementReduit =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (page && !mouvementReduit) {
        page.classList.remove("route-fade");
        // Forcer un reflow pour pouvoir rejouer l'animation d'une navigation
        // à l'autre.
        void page.offsetWidth;
        page.classList.add("route-fade");
        const retirer = () => page.classList.remove("route-fade");
        page.addEventListener("animationend", retirer, { once: true });
        window.setTimeout(retirer, 800);
      }
    }

    const items = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.in)"));
    if (!items.length) return;

    const reveal = (el: Element) => {
      el.classList.add("in");
      el.classList.add("is-in");
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    items.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
    };
  }, [pathname]);

  /**
   * Le rail des réseaux est fixe à gauche : dès que le pied de page noir
   * arrive dans la fenêtre, il flotte par-dessus et casse l'alignement. On
   * masque le rail tant que le footer est visible, via une classe sur <html>.
   */
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>("footer.sf");
    if (!footer || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          document.documentElement.classList.toggle("is-footer", entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );

    io.observe(footer);
    return () => {
      io.disconnect();
      document.documentElement.classList.remove("is-footer");
    };
  }, [pathname]);

  return null;
}
