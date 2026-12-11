export type Locale = "fr" | "en";

export type Serie = { titre: string; lieu: string };

export const series: Record<Locale, Serie[]> = {
  fr: [
    { titre: "Portrait", lieu: "Lisbonne · 35 mm · f/2" },
    { titre: "Architecture", lieu: "Berlin · 24 mm · f/8" },
    { titre: "Paysage", lieu: "Bretagne · 50 mm · f/11" },
    { titre: "Nuit", lieu: "Paris · f/1.8 · 1/60" },
    { titre: "Matières", lieu: "Studio · 90 mm · f/8" },
    { titre: "Villes", lieu: "Séoul · 28 mm · f/5.6" },
  ],
  en: [
    { titre: "Portrait", lieu: "Lisbon · 35 mm · f/2" },
    { titre: "Architecture", lieu: "Berlin · 24 mm · f/8" },
    { titre: "Landscape", lieu: "Brittany · 50 mm · f/11" },
    { titre: "Night", lieu: "Paris · f/1.8 · 1/60" },
    { titre: "Materials", lieu: "Studio · 90 mm · f/8" },
    { titre: "Cities", lieu: "Seoul · 28 mm · f/5.6" },
  ],
};

export const copy = {
  fr: {
    scroll: "Défiler pour traverser",
    contact: "Contact",
    series: "Séries",
    availability: "Commandes ouvertes",
    year: "2027",
    write: "Écrire un mot",
    langLabel: "FR",
    alt: "Photographie de Sujee Design",
  },
  en: {
    scroll: "Scroll to cross",
    contact: "Contact",
    series: "Series",
    availability: "Commissions open",
    year: "2027",
    write: "Say hello",
    langLabel: "EN",
    alt: "Photography by Sujee Design",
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
