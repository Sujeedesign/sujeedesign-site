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
 * script bloquant en mobile pour rien sur les fiches services. Ils passent donc
 * en `lazyOnload`, et seulement sur ces routes. `site.js` et `rl.js` attendent
 * leur arrivée, sinon le pin ne se poserait jamais.
 *
 * Les URL arrivent du composant serveur `scripts.tsx` : `assetHref` lit le
 * disque (`node:fs`), donc il ne peut pas être importé ici.
 */
export function SiteScriptsClient({ gsapSrc, scrollTriggerSrc, siteSrc, animSrc, rlSrc }: Props) {
  const pathname = usePathname();
  const [needsGsap, setNeedsGsap] = useState(false);
  const [gsapLoaded, setGsapLoaded] = useState(false);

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

  return (
    <>
      {needsGsap ? (
        <Script src={gsapSrc} strategy="lazyOnload" onLoad={() => setGsapLoaded(true)} />
      ) : null}
      {/* ScrollTrigger se greffe sur le global `gsap` : on ne le demande
          qu'une fois la bibliothèque de base réellement exécutée. */}
      {gsapLoaded ? <Script src={scrollTriggerSrc} strategy="lazyOnload" /> : null}
      <Script src={siteSrc} strategy="afterInteractive" />
      <Script src={animSrc} strategy="afterInteractive" />
      {pathname === "/realisations" ? <Script src={rlSrc} strategy="afterInteractive" /> : null}
    </>
  );
}
