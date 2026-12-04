"use client";

import { useEffect, useState } from "react";
import type { HeroFilm } from "@/content/hero-video";

/**
 * Film de l'ouverture, superposé à l'image de couverture.
 *
 * Monté côté client uniquement, après vérification des préférences : rien en
 * `prefers-reduced-motion`, rien sous 900 px (le cadrage 16/9 ne tient pas en
 * portrait, et l'image portrait fait le travail) ni en économie de données.
 * Dans ces cas l'image de couverture reste seule, et c'est elle qui porte le
 * LCP. Le film n'apparaît qu'une fois la première image prête (`is-on`), donc
 * jamais d'écran noir.
 */
export function HeroVideo({ film }: { film: HeroFilm }) {
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 900px)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const slow =
      connection?.saveData === true ||
      (typeof connection?.effectiveType === "string" &&
        /(^|-)2g$/.test(connection.effectiveType));

    setMount(!reduce.matches && !narrow.matches && !slow);
  }, []);

  if (!mount) return null;

  return (
    <video
      className="hero__video"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={film.poster}
      width={film.width}
      height={film.height}
      aria-hidden="true"
      tabIndex={-1}
      onCanPlay={(event) => event.currentTarget.classList.add("is-on")}
    >
      <source src={film.mp4} type="video/mp4" />
      <source src={film.webm} type="video/webm" />
    </video>
  );
}
