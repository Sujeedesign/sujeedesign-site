"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroFilm } from "@/content/hero-video";

/**
 * Film de l'ouverture, superposé à l'image de couverture.
 *
 * Monté côté client uniquement, après vérification des préférences : rien en
 * `prefers-reduced-motion` ni en économie de données. Le film tourne aussi sur
 * mobile : il couvre le cadre en `object-fit: cover`, donc le 16/9 est recadré
 * au centre et l'affiche portrait reste le repli si la lecture échoue (iOS en
 * mode économie d'énergie, par exemple).
 *
 * L'image de couverture est rendue par le serveur et porte le LCP ; le film ne
 * se montre qu'une fois la première image prête (`is-on`), donc jamais d'écran
 * noir. Si `play()` est refusé, la classe `is-off` laisse l'affiche seule.
 */
export function HeroVideo({ film }: { film: HeroFilm }) {
  const [mount, setMount] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const slow =
      connection?.saveData === true ||
      (typeof connection?.effectiveType === "string" &&
        /(^|-)2g$/.test(connection.effectiveType));

    setMount(!reduce.matches && !slow);
  }, []);

  useEffect(() => {
    if (!mount) return;
    const video = ref.current;
    if (!video) return;

    // Safari peut refuser l'autoplay (économiseur d'énergie, onglet en
    // arrière-plan) : on garde alors l'affiche plutôt qu'une vidéo figée.
    const start = () => {
      video.play().catch(() => video.classList.add("is-off"));
    };
    if (video.readyState >= 2) start();
    else video.addEventListener("loadeddata", start, { once: true });

    return () => video.removeEventListener("loadeddata", start);
  }, [mount]);

  if (!mount) return null;

  return (
    <video
      ref={ref}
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
