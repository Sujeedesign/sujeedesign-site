/**
 * Calculateur de budget site web — données et règles.
 *
 * Source unique : grille tarifaire du CRM (prestations « Digital & web »,
 * relevées le 11 décembre 2026) et les paliers publiés dans le guide
 * `/guides/prix-site-internet`. Aucun prix n'est inventé ici : chaque borne
 * correspond soit au `tarif_ref` du CRM, soit à sa fourchette de marché
 * (`marche_min` / `marche_max`), soit à un produit du tarif journalier
 * (500 € la journée).
 *
 * Les bornes basses s'additionnent entre elles, les bornes hautes aussi, sans
 * arrondi : un visiteur qui recompte à la main retrouve exactement le total.
 */
import { formatEuro, formatRange, type Range } from "./budget-identity";

export type ProjetId = "landing" | "statique" | "wordpress" | "shopify" | "refonte";

export type OptionSiteId = "charte" | "identite" | "photo" | "reseaux" | "campagne" | "evolution";

export type Projet = {
  id: ProjetId;
  /** Libellé du bouton radio, à la première personne. */
  label: string;
  /** Nom court utilisé dans le détail et le récapitulatif. */
  shortLabel: string;
  /** Ce que l'on achète, en une phrase. */
  note: string;
  /** Contenu de l'offre (tableau « Ce qui est inclus »). */
  includes: string;
  range: Range;
  /** Durée de production annoncée, jamais promise au jour près. */
  delai: string;
};

export type OptionSite = {
  id: OptionSiteId;
  label: string;
  shortLabel: string;
  range: Range;
};

/**
 * Cinq points de départ, du plus simple au plus lourd.
 *
 * Landing page : `tarif_ref` 1 250 €, marché 1 000 à 1 500 €.
 * Site statique : 2 000 €, marché 1 500 à 2 500 €.
 * Site WordPress : 2 750 €, marché 2 000 à 3 500 €.
 * Boutique Shopify : 4 000 €, marché 3 000 à 5 000 €.
 * Refonte : au temps passé, 6 à 12 jours à 500 € (CRM, « Refonte / évolution
 * de site web - journée »).
 */
export const PROJETS: readonly Projet[] = [
  {
    id: "landing",
    label: "Une page pour lancer une offre",
    shortLabel: "Landing page",
    note: "Une page, un objectif, une maquette.",
    includes:
      "Une page, maquette et intégration, formulaire de contact, mesure d'audience, mise en ligne",
    range: { low: 1000, high: 1500 },
    delai: "une à deux semaines",
  },
  {
    id: "statique",
    label: "Un site vitrine statique",
    shortLabel: "Site statique",
    note: "Rapide, sans base de données, sans back-office.",
    includes:
      "HTML/CSS, cinq à sept pages, direction visuelle sur mesure, aucune base de données, hébergement simple",
    range: { low: 1500, high: 2500 },
    delai: "trois à cinq semaines",
  },
  {
    id: "wordpress",
    label: "Un site vitrine WordPress",
    shortLabel: "Site WordPress",
    note: "Vous publiez vos textes et vos images vous-même.",
    includes:
      "Cinq à dix pages, thème adapté à la marque, extensions essentielles, formation à la publication",
    range: { low: 2000, high: 3500 },
    delai: "trois à six semaines",
  },
  {
    id: "shopify",
    label: "Une boutique en ligne",
    shortLabel: "Boutique Shopify",
    note: "Catalogue, paiement, livraison.",
    includes:
      "Thème personnalisé, catalogue, paiement et livraison paramétrés, pages légales, formation à la gestion des commandes",
    range: { low: 3000, high: 5000 },
    delai: "six à douze semaines",
  },
  {
    id: "refonte",
    label: "Une refonte de site existant",
    shortLabel: "Refonte",
    note: "Auditer, reprendre, migrer sans perdre le référencement.",
    includes:
      "Audit de l'existant, nouvelle arborescence, reprise des contenus, redirections, migration des adresses",
    range: { low: 3000, high: 6000 },
    delai: "quatre à dix semaines",
  },
];

/**
 * Six options chiffrées, toutes issues du CRM ou du tarif journalier :
 * charte 1 200 € (900 à 2 500), identité complète 2 200 € (1 500 à 4 000),
 * shooting 250 € la demi-journée et 500 € la journée, dix visuels réseaux
 * 410 € (300 à 800), landing de campagne 1 250 € (1 000 à 1 500), évolution
 * facturée à la journée.
 */
export const OPTIONS_SITE: readonly OptionSite[] = [
  {
    id: "charte",
    label: "Une charte graphique",
    shortLabel: "Charte graphique",
    range: { low: 900, high: 2500 },
  },
  {
    id: "identite",
    label: "Une identité visuelle complète",
    shortLabel: "Identité complète",
    range: { low: 1500, high: 4000 },
  },
  {
    id: "photo",
    label: "Un shooting photo sur place",
    shortLabel: "Shooting photo",
    range: { low: 250, high: 500 },
  },
  {
    id: "reseaux",
    label: "Dix visuels pour les réseaux",
    shortLabel: "Visuels réseaux",
    range: { low: 300, high: 800 },
  },
  {
    id: "campagne",
    label: "Une landing page de campagne",
    shortLabel: "Landing de campagne",
    range: { low: 1000, high: 1500 },
  },
  {
    id: "evolution",
    label: "Des évolutions après la mise en ligne",
    shortLabel: "Évolutions",
    range: { low: 500, high: 1000 },
  },
];

export type LigneBudget = { id: string; label: string; range: Range };

export type ResultatSite = {
  range: Range;
  lines: LigneBudget[];
  /** Postes les plus lourds, pour la phrase de résumé. */
  top: string[];
  /** Texte copiable, prêt à coller dans un e-mail. */
  recap: string;
};

/**
 * Additionne les bornes du projet retenu et des options cochées.
 * Retourne `null` tant qu'aucun point de départ n'est choisi : les options
 * seules ne composent pas un projet.
 */
export function computeSiteBudget(
  projet: ProjetId | null,
  options: OptionSiteId[],
): ResultatSite | null {
  if (!projet) return null;
  const base = PROJETS.find((item) => item.id === projet);
  if (!base) return null;

  const chosen = OPTIONS_SITE.filter((option) => options.includes(option.id));
  const lines: LigneBudget[] = [
    { id: base.id, label: base.shortLabel, range: base.range },
    ...chosen.map((option) => ({
      id: option.id,
      label: option.shortLabel,
      range: option.range,
    })),
  ];

  const range = {
    low: lines.reduce((total, line) => total + line.range.low, 0),
    high: lines.reduce((total, line) => total + line.range.high, 0),
  };

  const top = [...lines]
    .sort((a, b) => b.range.high - a.range.high)
    .slice(0, 2)
    .map((line) => line.label.toLowerCase());

  const detail = lines
    .map((line) => `- ${line.label} : ${formatRange(line.range)}`)
    .join("\n");

  const recap = [
    `Budget site web estimé : ${formatRange(range)} HT`,
    "",
    detail,
    "",
    "Estimation issue de sujeedesign.com/ressources/calculateur-budget-site-web.",
    "Ce n'est pas un devis : le périmètre et les contenus le précisent.",
  ].join("\n");

  return { range, lines, top, recap };
}

export { formatEuro, formatRange };
