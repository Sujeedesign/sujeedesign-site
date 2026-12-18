/**
 * Table des routes publiques de la vitrine.
 *
 * Une seule source pour les liens internes : aucun `href` en dur dans les composants.
 * Les chemins reprennent ceux de l'ancien site (sans `.html`, sans préfixe `/v5`), pour
 * conserver le référencement sans redirection.
 */
export const routes = {
  home: "/",
  realisations: "/realisations",
  /**
   * Hub des prestations. Il vit sur `/prestations` et non sur `/services` :
   * Google refusait d'indexer `/services` après une dizaine de demandes
   * manuelles alors que la page était saine (200, canonical self, aucun
   * noindex, 25 liens entrants). On repositionne le hub sur une URL neuve,
   * avec un 301 depuis l'ancienne ; les fiches service, elles, restent sous
   * `/services/<slug>` et ne bougent pas.
   */
  services: "/prestations",
  aPropos: "/a-propos",
  agentsIa: "/agents-ia",
  contact: "/contact",
  mentionsLegales: "/mentions-legales",
  /** Hub des pages outils et guides, hors menu principal. */
  ressources: "/ressources",
  /** Index éditorial des guides. */
  guides: "/guides",
  /** Calculateur de budget identité. */
  calculateurBudgetIdentite: "/ressources/calculateur-budget-identite",
  /** Calculateur de budget site web (P25). */
  calculateurBudgetSite: "/ressources/calculateur-budget-site-web",
  /** Calculateur de prix par type de site (P6). */
  calculateurSiteInternet: "/ressources/calculateur-site-internet",
  /** Guide du tarif d'un graphiste freelance (M1). */
  guideTarifGraphiste: "/guides/tarif-graphiste-freelance",
  /** Guide de prix du logo. */
  guidePrixLogo: "/guides/prix-logo",
  /** Guide de prix d'un site internet. */
  guidePrixSite: "/guides/prix-site-internet",
  /** Guide de prix d'une refonte de site (P11). */
  guidePrixRefonte: "/guides/prix-refonte-site",
  /** Guide de prix de l'identité visuelle (P9). */
  guidePrixIdentite: "/guides/prix-identite-visuelle",
  /** Guide de prix de la charte graphique (P10). */
  guidePrixCharte: "/guides/prix-charte-graphique",
  /** Guide : agence ou freelance, comment choisir. */
  guideAgenceFreelance: "/guides/agence-ou-graphiste-freelance",
  /** Guide D2 : logo, plateforme, freelance ou studio. */
  guideLogoOptions: "/guides/logo-studio-freelance-plateforme",
  /** Guide des tendances web design 2027. */
  guideTendances2027: "/guides/tendances-web-design-2027",
  /** Guide des tendances logo 2027 (séparé du guide site, pour ne pas mélanger les deux sujets). */
  guideTendancesLogo2027: "/guides/tendances-logo-2027",
  /** Guide de choix des assistants IA : comparatif, agents, usages en PME. */
  guideQuelleIA: "/guides/quelle-ia-choisir",
  /** Cluster IA : la mécanique d'un modèle de langage. */
  guideCommentFonctionneIA: "/guides/comment-fonctionne-une-ia",
  /** Cluster IA : agent, outils, RAG, garde-fous. */
  guideAgentIA: "/guides/quest-ce-qu-un-agent-ia",
  /** Cluster IA : usages, coûts, RGPD et AI Act en entreprise. */
  guideIAPourEntreprise: "/guides/ia-pour-mon-entreprise",
  /** Cluster IA : prise en main des trois assistants. */
  guideUtiliserIA: "/guides/utiliser-chatgpt-claude-gemini",
  /** Cluster IA : glossaire de quarante termes. */
  guideGlossaireIA: "/guides/glossaire-ia",
  /** Modèle de cahier des charges de site, DOCX et PDF. */
  modeleCahierDesCharges: "/ressources/modele-cahier-des-charges-site",
  /** Générateur de brief identité, avec export PDF. */
  generateurBriefIdentite: "/ressources/generateur-brief-identite",
  /** Test de logo : lisibilité, contraste, un seul ton. */
  testerSonLogo: "/ressources/tester-son-logo",
  /** Vérificateur de contraste WCAG entre deux couleurs. */
  testContraste: "/ressources/test-contraste-couleur",
  /** Générateur de charte graphique : palette, typographie, export. */
  generateurCharte: "/ressources/generateur-charte-graphique",
  /** Série key art : prompt complet et méthode de déclinaison. */
  promptsKeyArtGta: "/ressources/prompts-key-art-gta",
  /** Tunnel VTC : guide, fiches gratuites et offre site clé en main. */
  vtc: "/reussir-examen-vtc",
  /** Landing de vente : création de site WordPress, grille de prix par niveau. */
  landingWordpress: "/creation-site-wordpress",
  /** Landing de vente : création de site Shopify, du thème personnalisé au sur-mesure. */
  landingShopify: "/creation-site-shopify",
  /** Landing de vente : création de site sur mesure, design et développement. */
  landingSurMesure: "/creation-site-sur-mesure",
} as const;

/** Slugs des cinq services, dans l'ordre éditorial 01 → 05. */
export const serviceSlugs = [
  "identite-de-marque",
  "direction-artistique",
  "site-ecommerce",
  "contenu-reseaux",
  "agents-ia",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

/**
 * Base des fiches service. Distincte de `routes.services` : le hub a déménagé
 * sur `/prestations`, les fiches restent sous `/services/<slug>` parce qu'elles
 * sont indexées et qu'un déménagement en bloc ferait perdre leur historique.
 */
export const SERVICES_BASE = "/services";

export function servicePath(slug: ServiceSlug): string {
  return `${SERVICES_BASE}/${slug}`;
}

/**
 * Lien public d'un service : l'offre « agents IA » vit à la racine (`/agents-ia`),
 * hors arborescence `/services`, comme dans le v5.
 */
export function serviceHref(slug: ServiceSlug): string {
  return slug === "agents-ia" ? routes.agentsIa : servicePath(slug);
}

export function realisationPath(slug: string): string {
  return `${routes.realisations}/${slug}`;
}

/**
 * Contact : adresse et téléphone publics du studio.
 *
 * Source unique. Les CTA ne pointent jamais vers `mailto:` : ils ouvrent la page
 * `/contact` (formulaire + assistant). L'adresse n'est utilisée que là où elle est
 * affichée en clair (pied de page, mentions légales, page contact).
 */
export const CONTACT_EMAIL = "hello@sujeedesign.com";

/** Numéro affiché, groupé à la française. */
export const CONTACT_PHONE = "06 51 51 74 63";

/** Même numéro au format E.164, pour les liens `tel:`. */
export const CONTACT_PHONE_HREF = "tel:+33651517463";

export function mailto(subject?: string): string {
  const base = `mailto:${CONTACT_EMAIL}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
