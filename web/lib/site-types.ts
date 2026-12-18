/**
 * Fourchettes par type de site (page /ressources/calculateur-site-internet).
 *
 * Les formules ne sont pas recopiées : elles viennent des trois landings
 * (`lib/content/landings.ts`, prix publiés le 1er décembre 2026) et du guide
 * de refonte (`/guides/prix-refonte-site`, prix du 16 décembre 2026). Un
 * changement de prix sur une landing se répercute ici sans retouche.
 *
 * Les fourchettes de marché viennent de la grille CRM (prestations Digital &
 * web, décembre 2026) : site vitrine WordPress 2 000 à 3 500 €, boutique
 * Shopify 3 000 à 5 000 €.
 */
import { landingShopify, landingSurMesure, landingWordpress } from "./content/landings";
import type { Range } from "./budget-identity";

export type TypeSiteId = "wordpress" | "shopify" | "surmesure" | "refonte";

export type FormuleSite = {
  id: string;
  /** Nom commercial tel qu'il figure sur la landing. */
  nom: string;
  /** Prix affiché, prêt à lire. */
  prix: string;
  /** Valeur numérique pour le tri ou un test ; fourchette si le prix varie. */
  range: Range;
  /** Délai indicatif. */
  delai: string;
  /** À qui la formule s'adresse. */
  pourQui: string;
  /** Les premiers éléments compris, pour le résultat du calculateur. */
  inclus: readonly string[];
  /** Page de détail de la formule (landing ou guide). */
  href: string;
};

export type TypeSite = {
  id: TypeSiteId;
  /** Libellé du bouton radio. */
  label: string;
  /** Nom court pour le détail et le récapitulatif. */
  short: string;
  /** Ce que l'on achète, en une phrase. */
  note: string;
  /** Repère de marché, quand la grille CRM en fournit un. */
  marche: string;
  /** Lien vers la page qui détaille ce type. */
  href: string;
  /** Libellé du lien. */
  hrefLabel: string;
  formules: readonly FormuleSite[];
};

/** Délais et contenus repris de la landing WordPress (1er décembre 2026). */
const WORDPRESS: TypeSite = {
  id: "wordpress",
  label: "Un site vitrine WordPress",
  short: "Site WordPress",
  note: "Vous publiez vos textes et vos images vous-même.",
  marche: "2 000 à 3 500 €",
  href: landingWordpress.path,
  hrefLabel: "Voir les formules WordPress",
  formules: landingWordpress.grid.tiers.map((tier) => ({
    id: tier.name,
    nom: tier.name,
    prix: tier.price,
    range: { low: tier.priceValue, high: tier.priceValue },
    delai: tier.delay,
    pourQui: tier.forWho,
    inclus: tier.included.slice(0, 4),
    href: landingWordpress.path,
  })),
};

const SHOPIFY: TypeSite = {
  id: "shopify",
  label: "Une boutique en ligne Shopify",
  short: "Boutique Shopify",
  note: "Catalogue, paiement, livraison.",
  marche: "3 000 à 5 000 €",
  href: landingShopify.path,
  hrefLabel: "Voir les formules Shopify",
  formules: landingShopify.grid.tiers.map((tier) => ({
    id: tier.name,
    nom: tier.name,
    prix: tier.price,
    range: { low: tier.priceValue, high: tier.priceValue },
    delai: tier.delay,
    pourQui: tier.forWho,
    inclus: tier.included.slice(0, 4),
    href: landingShopify.path,
  })),
};

const SURMESURE: TypeSite = {
  id: "surmesure",
  label: "Un site sur mesure",
  short: "Site sur mesure",
  note: "Design et développement dessinés pour votre activité.",
  marche: "4 500 à 15 000 €",
  href: landingSurMesure.path,
  hrefLabel: "Voir les formules sur mesure",
  formules: landingSurMesure.grid.tiers.map((tier) => ({
    id: tier.name,
    nom: tier.name,
    prix: tier.price,
    range: { low: tier.priceValue, high: tier.priceValue },
    delai: tier.delay,
    pourQui: tier.forWho,
    inclus: tier.included.slice(0, 4),
    href: landingSurMesure.path,
  })),
};

/** Trois niveaux du guide refonte (1 000-1 500, 2 000-4 000, 4 000-8 000 €). */
const REFONTE: TypeSite = {
  id: "refonte",
  label: "La refonte de mon site existant",
  short: "Refonte",
  note: "Auditer, reprendre, migrer sans perdre le référencement.",
  marche: "1 000 à 8 000 €",
  href: "/guides/prix-refonte-site",
  hrefLabel: "Lire le guide de la refonte",
  formules: [
    {
      id: "rafraichissement",
      nom: "Rafraîchissement visuel",
      prix: "1 000 à 1 500 €",
      range: { low: 1000, high: 1500 },
      delai: "1 à 3 jours",
      pourQui: "Le design a vieilli, la structure et les contenus restent bons.",
      inclus: [
        "Nouveau thème ou nouvelle direction sur les modèles existants",
        "Images recompressées",
        "Correctifs mobiles",
      ],
      href: "/guides/prix-refonte-site",
    },
    {
      id: "partielle",
      nom: "Refonte partielle",
      prix: "2 000 à 4 000 €",
      range: { low: 2000, high: 4000 },
      delai: "4 à 8 jours",
      pourQui: "Le site fonctionne, mais le parcours et le design ne suivent plus.",
      inclus: [
        "Refonte des modèles qui comptent (accueil, page service, contact)",
        "Reprise triée des contenus",
        "Redirections des pages qui changent d'adresse",
      ],
      href: "/guides/prix-refonte-site",
    },
    {
      id: "complete",
      nom: "Refonte complète",
      prix: "4 000 à 8 000 €",
      range: { low: 4000, high: 8000 },
      delai: "8 à 16 jours",
      pourQui: "Technologie, structure et contenu doivent être revus ensemble.",
      inclus: [
        "Audit de l'existant et nouvelle arborescence",
        "Design des modèles et intégration",
        "Plan de migration et de redirections 301",
      ],
      href: "/guides/prix-refonte-site",
    },
  ],
};

export const TYPES_SITE: readonly TypeSite[] = [WORDPRESS, SHOPIFY, SURMESURE, REFONTE];

export type ResultatTypeSite = {
  type: TypeSite;
  formule: FormuleSite;
  /** Index de la formule dans le type, pour l'affichage "niveau 2 sur 3". */
  index: number;
  total: number;
  recap: string;
};

/** Retourne la formule du type demandé, ou `null` si le type n'existe pas. */
export function findFormule(typeId: TypeSiteId | null, index: number): ResultatTypeSite | null {
  if (!typeId) return null;
  const type = TYPES_SITE.find((item) => item.id === typeId);
  if (!type) return null;
  const formule = type.formules[index] ?? type.formules[0];
  if (!formule) return null;

  const recap = [
    `Estimation de budget — ${type.short} : ${formule.nom}`,
    `Prix de départ : ${formule.prix} HT`,
    `Délai indicatif : ${formule.delai}`,
    "",
    "Compris :",
    ...formule.inclus.map((ligne) => `- ${ligne}`),
    "",
    "Estimation issue de sujeedesign.com/ressources/calculateur-site-internet.",
    "Ce n'est pas un devis : le périmètre et les contenus le précisent.",
  ].join("\n");

  return { type, formule, index, total: type.formules.length, recap };
}
