"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Props = {
  gsapSrc: string;
  scrollTriggerSrc: string;
  siteSrc: string;
  animSrc: string;
  rlSrc: string;
};

/**
 * Parties client des scripts de la vitrine.
 *
 * GSAP 3.13 + ScrollTrigger ne servent qu'à deux endroits :
 * - le pin du hero de l'accueil (`site.js`), en desktop sans `prefers-reduced-motion` ;
 * - `/realisations` (`rl.js` : repli du hero, profondeur de la pile de cartes).
 * Ils étaient chargés en `afterInteractive` sur **toutes** les pages : 2,3 s de
 * script bloquant en mobile pour rien sur les fiches services. Ils sont donc
 * demandés seulement sur ces routes, hors chemin critique.
 *
 * Chargement impératif plutôt que deux `<Script strategy="lazyOnload">` en
 * cascade : ScrollTrigger se greffe sur le global `gsap`, il faut donc une
 * vraie séquence. Avec `onLoad` + état React, la seconde balise n'était montée
 * qu'après un re-rendu, et ce re-rendu manquait de temps en temps depuis que
 * l'hydratation est plus rapide : GSAP arrivait, ScrollTrigger jamais, et le
 * pin du hero restait absent une visite sur trois. Ici on enchaîne les deux
 * chargements dans une promesse, sans dépendre d'un rendu.
 *
 * Les URL arrivent du composant serveur `scripts.tsx` : `assetHref` lit le
 * disque (`node:fs`), donc il ne peut pas être importé ici.
 */
export function SiteScriptsClient({ gsapSrc, scrollTriggerSrc, siteSrc, animSrc, rlSrc }: Props) {
  const pathname = usePathname();
  const [needsGsap, setNeedsGsap] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktopMotion = window.matchMedia(
      "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
    ).matches;
    // /realisations : la profondeur de la pile se calcule en JS même en mobile.
    // Accueil : le pin n'existe qu'en desktop sans réduction de mouvement.
    if (pathname === "/realisations") setNeedsGsap(!reduced);
    else if (pathname === "/") setNeedsGsap(desktopMotion);
    else setNeedsGsap(false);
  }, [pathname]);

  useEffect(() => {
    if (!needsGsap) return;
    let cancelled = false;

    // `async = false` : les deux fichiers gardent leur ordre d'insertion même
    // si le second revient du cache avant le premier. On attend `load` de la
    // page pour ne pas disputer la bande passante au premier écran.
    const load = (src: string) =>
      new Promise<void>((resolve, reject) => {
        if (document.querySelector(`script[data-sjd="${src}"]`)) {
          resolve();
          return;
        }
        const el = document.createElement("script");
        el.src = src;
        el.async = false;
        el.dataset.sjd = src;
        el.addEventListener("load", () => resolve(), { once: true });
        el.addEventListener("error", () => reject(new Error(src)), { once: true });
        document.body.appendChild(el);
      });

    const run = () => {
      if (cancelled) return;
      load(gsapSrc)
        .then(() => {
          if (cancelled) return;
          return load(scrollTriggerSrc);
        })
        .catch(() => {
          /* bibliothèque indisponible : `site.js` et `rl.js` abandonnent
             proprement après leurs tentatives, la page reste utilisable */
        });
    };

    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", run);
    };
  }, [needsGsap, gsapSrc, scrollTriggerSrc]);

  return (
    <>
      <Script src={siteSrc} strategy="afterInteractive" />
      <Script src={animSrc} strategy="afterInteractive" />
      {pathname === "/realisations" ? <Script src={rlSrc} strategy="afterInteractive" /> : null}
    </>
  );
}
