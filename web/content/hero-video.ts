/**
 * Film de l'ouverture de l'accueil.
 *
 * Le hero affiche la couverture du projet `project` comme image de LCP, puis
 * superpose ce film muet en boucle dès que le navigateur veut bien le lire.
 * L'image reste le repli : pas de vidéo sur mobile, ni en mouvement réduit,
 * ni en économie de données (voir `HeroVideo`).
 *
 * Remplacer ce fichier, ou passer `heroFilm` à `null`, rend le hero à son
 * fonctionnement d'origine, image seule.
 */
export type HeroFilm = {
  /** Slug du projet dont la couverture sert d'affiche. */
  project: string;
  mp4: string;
  webm: string;
  poster: string;
  width: number;
  height: number;
};

export const heroFilm: HeroFilm = {
  project: "harmozo",
  mp4: "/assets/video/harmozo/hero-harmozo.mp4",
  webm: "/assets/video/harmozo/hero-harmozo.webm",
  poster: "/assets/video/harmozo/poster-hero.jpg",
  width: 1600,
  height: 900,
};
