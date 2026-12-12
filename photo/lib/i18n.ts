export type Locale = "fr" | "en";

export type Categorie = { nom: string; compte: number };

export const categories: Record<Locale, Categorie[]> = {
  fr: [
    { nom: "Portrait", compte: 14 },
    { nom: "Paysage", compte: 22 },
    { nom: "Produit", compte: 18 },
    { nom: "Nuit", compte: 12 },
    { nom: "Architecture", compte: 16 },
  ],
  en: [
    { nom: "Portrait", compte: 14 },
    { nom: "Landscape", compte: 22 },
    { nom: "Product", compte: 18 },
    { nom: "Night", compte: 12 },
    { nom: "Architecture", compte: 16 },
  ],
};

export const copy = {
  fr: {
    nav: { series: "Séries", about: "À propos", contact: "Contact" },
    headline: ["Seize images.", "Aucune au même endroit."],
    rubriques: ["Portrait", "Paysage", "Produit", "Nuit"],
    scroll: "Défiler pour entrer",
    indexTitle: "Séries",
    indexRange: "2024 — 2026",
    indexNote: "Les séries ouvrent en ligne prochainement.",
    images: (n: number) => `${n} images`,
    aboutTitle: "À propos",
    about:
      "Depuis 2013, Sujee Design construit des images pour des marques, des lieux et des gens. Portrait, paysage, produit, nuit. Basé à Paris, disponible ailleurs.",
    contactTitle: "Contact",
    availability: "Commandes ouvertes",
    year: "2027",
    write: "Écrire un mot",
    email: "contact@sujeedesign.com",
    place: "Paris 11e",
    rights: "Tous droits réservés",
    alt: "Photographie de Sujee Design",
    shoot: {
      kicker: "Prise de vue",
      title: ["Viser.", "Cadrer.", "Déclencher."],
      sub: "Chaque image commence par un regard. Portrait, paysage, produit, nuit.",
      cta: "Travaillons ensemble",
      hint: "Défiler pour déclencher",
    },
  },
  en: {
    nav: { series: "Series", about: "About", contact: "Contact" },
    headline: ["Sixteen images.", "No two in the same place."],
    rubriques: ["Portrait", "Landscape", "Product", "Night"],
    scroll: "Scroll to enter",
    indexTitle: "Series",
    indexRange: "2024 — 2026",
    indexNote: "Series open online soon.",
    images: (n: number) => `${n} images`,
    aboutTitle: "About",
    about:
      "Since 2013, Sujee Design has been building images for brands, places and people. Portrait, landscape, product, night. Based in Paris, available anywhere.",
    contactTitle: "Contact",
    availability: "Commissions open",
    year: "2027",
    write: "Say hello",
    email: "contact@sujeedesign.com",
    place: "Paris 11e",
    rights: "All rights reserved",
    alt: "Photography by Sujee Design",
    shoot: {
      kicker: "Taking the shot",
      title: ["Aim.", "Frame.", "Release."],
      sub: "Every image begins with a look. Portrait, landscape, product, night.",
      cta: "Let us work together",
      hint: "Scroll to shoot",
    },
  },
} as const;

/** Détecte la langue depuis le navigateur, sans dépendre d'un cookie serveur. */
export function detectLocale(): Locale {
  if (typeof navigator === "undefined") return "fr";
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const l of langs) {
    const code = (l || "").toLowerCase();
    if (code.startsWith("fr")) return "fr";
    if (code.startsWith("en")) return "en";
  }
  return "fr";
}
