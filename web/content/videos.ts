/**
 * Films intégrés aux fiches réalisations.
 *
 * Les vidéos ne passent pas par le back office : le catalogue ne transporte que
 * des images. Ce registre versionné associe un slug de fiche à ses films, servis
 * depuis /public/assets/video/<slug>/. Un fichier absent de ce registre n'affiche
 * aucun lecteur.
 *
 * Chaque film est proposé en MP4 (H.264/AAC, meilleure prise en charge matérielle)
 * puis en WebM (VP9/Opus) pour les navigateurs libres compilés sans H.264.
 */
export type ProjectVideo = {
  mp4: string;
  webm: string;
  poster: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  /**
   * Habillage de la section « Films » de la fiche. Porté par le premier film
   * du projet ; sans lui, la section parle du film au singulier.
   */
  section?: { label: string; title: string; intro: string };
};

export const projectVideos: Record<string, ProjectVideo[]> = {
  harmozo: [
    {
      mp4: "/assets/video/harmozo/film-harmozo.mp4",
      webm: "/assets/video/harmozo/film-harmozo.webm",
      poster: "/assets/video/harmozo/poster-film.jpg",
      title: "Harmozo — JUSTE",
      caption: "Film de marque, 58 secondes",
      width: 1600,
      height: 900,
      section: {
        label: "Le film",
        title: "Harmozo, JUSTE",
        intro: "Le film de marque, 58 secondes, dans son montage final.",
      },
    },
  ],
  "fleur-de-louse": [
    {
      mp4: "/assets/video/fleur-de-louse/film-fleur.mp4",
      webm: "/assets/video/fleur-de-louse/film-fleur.webm",
      poster: "/assets/video/fleur-de-louse/poster-film.jpg",
      title: "Fleur de Louse — Les loser",
      caption: "Film de marque, 62 secondes",
      width: 1600,
      height: 900,
      section: {
        label: "Le film",
        title: "Les loser",
        intro: "Le film de marque, 62 secondes, dans son montage final.",
      },
    },
  ],
  "xviii-xix": [
    {
      mp4: "/assets/video/xviii-xix/film-xviii-xix.mp4",
      webm: "/assets/video/xviii-xix/film-xviii-xix.webm",
      poster: "/assets/video/xviii-xix/poster-film.jpg",
      title: "XVIII•XIX — Émancipation discrète",
      caption: "Film de marque, 51 secondes",
      width: 1600,
      height: 900,
      section: {
        label: "Le film",
        title: "Émancipation discrète",
        intro: "Le second film de la duologie, 51 secondes, dans son montage final.",
      },
    },
  ],
  prevenzione: [
    {
      mp4: "/assets/video/prevenzione/film-prevenzione.mp4",
      webm: "/assets/video/prevenzione/film-prevenzione.webm",
      poster: "/assets/video/prevenzione/poster-film.jpg",
      title: "Prevenzione — Le Quartier",
      caption: "Film de marque, 50 secondes",
      width: 1600,
      height: 900,
      section: {
        label: "Le film",
        title: "La Remontée",
        intro: "Le premier film de la duologie, 50 secondes, dans son montage final.",
      },
    },
  ],
  "societe-generale-voeux-2018": [
    {
      mp4: "/assets/video/societe-generale-voeux-2018/claisse.mp4",
      webm: "/assets/video/societe-generale-voeux-2018/claisse.webm",
      poster: "/assets/img/projet/societe-generale-voeux-2018/poster-claisse.jpg",
      title: "Geneviève Claisse, Cercles",
      caption: "Film de vœux 2018, 25 secondes, animation After Effects",
      width: 1280,
      height: 720,
      section: {
        label: "Les deux animations",
        title: "Les vœux, en mouvement",
        intro: "Les deux films diffusés pour les vœux 2018, dans leur montage final.",
      },
    },
    {
      mp4: "/assets/video/societe-generale-voeux-2018/granet.mp4",
      webm: "/assets/video/societe-generale-voeux-2018/granet.webm",
      poster: "/assets/img/projet/societe-generale-voeux-2018/poster-granet.jpg",
      title: "Louis Granet, Sans titre",
      caption: "Film de vœux 2018, 25 secondes, animation After Effects",
      width: 1280,
      height: 720,
    },
  ],
};
