import { site } from "@/content/site";
import type { Project } from "@/content/projects";
import { realisationPath, routes, serviceHref, type ServiceSlug } from "@/lib/routes";

/**
 * Données structurées de la vitrine.
 *
 * Un seul graphe `@graph` par page, assemblé par `pageGraph()`. Les nœuds de base
 * (studio, personne, site) sont toujours présents pour que les `@id` référencés
 * par les nœuds de page se résolvent dans le même document.
 *
 * Règle : rien d'inventé. Pas d'`aggregateRating`, pas de prix, pas d'avis.
 * Les valeurs viennent de `content/site.ts` et `content/projects.ts`.
 */

/** Identifiants stables, référencés tels quels depuis tous les nœuds. */
export const SCHEMA_IDS = {
  studio: `${site.url}/#studio`,
  personne: `${site.url}/#personne`,
  site: `${site.url}/#site`,
} as const;

export const IN_LANGUAGE = "fr-FR";

/** Chemin interne → URL absolue. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${site.url}/`).toString();
}

/** Image de partage d'une page (`/assets/img/og/<slug>.jpg`). */
export function ogImage(path: string): string {
  return absoluteUrl(`/assets/img/og/${path}.jpg`);
}

function imageObject(url: string) {
  return { "@type": "ImageObject", url, width: 1200, height: 630 };
}

/**
 * Noms publics des services. Les descriptions restent dans les composants :
 * la page les passe à `serviceNode()` pour éviter toute duplication de texte.
 */
export const serviceCatalog: Record<ServiceSlug, { name: string; serviceType: string }> = {
  "identite-de-marque": { name: "Identité de marque", serviceType: "Création d'identité visuelle" },
  "direction-artistique": {
    name: "Direction artistique",
    serviceType: "Direction artistique et création visuelle",
  },
  "site-ecommerce": { name: "Site & e-commerce", serviceType: "Création de site vitrine et e-commerce" },
  "contenu-reseaux": { name: "Contenu & réseaux", serviceType: "Production de contenu et réseaux sociaux" },
  "agents-ia": { name: "Agents IA", serviceType: "Automatisation et agents IA" },
};

/** Profils publics qui identifient le studio et la personne : réseaux et fiche Google. */
function sameAsLinks() {
  return [...site.socials.map((social) => social.href), ...(site.googleProfile ? [site.googleProfile] : [])];
}

/** Le studio, ancré sur `#studio`. */
export function studioNode() {
  return {
    "@type": "ProfessionalService",
    "@id": SCHEMA_IDS.studio,
    name: site.name,
    alternateName: site.alternateName,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    slogan: site.tagline,
    founder: { "@id": SCHEMA_IDS.personne },
    areaServed: site.areaServed,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    sameAs: sameAsLinks(),
    knowsAbout: Object.values(serviceCatalog).map((service) => service.name),
  };
}

/** Sujeepan Sabesan, ancré sur `#personne`. */
export function personNode() {
  return {
    "@type": "Person",
    "@id": SCHEMA_IDS.personne,
    name: site.founder,
    jobTitle: "Directeur artistique",
    url: absoluteUrl(routes.aPropos),
    image: imageObject(ogImage("a-propos")),
    worksFor: { "@id": SCHEMA_IDS.studio },
    sameAs: sameAsLinks(),
  };
}

/** Le site lui-même, ancré sur `#site`. */
export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": SCHEMA_IDS.site,
    name: site.name,
    alternateName: site.alternateName,
    url: site.url,
    inLanguage: IN_LANGUAGE,
    publisher: { "@id": SCHEMA_IDS.studio },
  };
}

export type SchemaNode = Record<string, unknown>;

/** Assemble le graphe d'une page : nœuds de base + nœuds propres à la page. */
export function pageGraph(nodes: SchemaNode[] = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [studioNode(), personNode(), websiteNode(), ...nodes],
  };
}

export type Crumb = { name: string; path: string };

/** Fil d'Ariane. Les `position` partent de 1, dans l'ordre du tableau. */
export function breadcrumbNode(crumbs: Crumb[]) {
  const last = crumbs[crumbs.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(last?.path ?? routes.home)}#fil`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/**
 * Année d'un projet. Certaines fiches couvrent une période (« 2013 — 2017 ») :
 * `dateCreated` ne peut alors pas être une année seule et part en
 * `temporalCoverage` au format ISO 8601.
 */
function projectDates(project: Project): { dateCreated?: string; temporalCoverage?: string } {
  const year = project.year?.trim();
  if (!year) return {};
  if (/^\d{4}$/.test(year)) return { dateCreated: year };
  const range = year.match(/(\d{4})\D+(\d{4})/u);
  if (range) return { temporalCoverage: `${range[1]}/${range[2]}` };
  return {};
}

/** Fiche projet, ancrée sur `<url>#projet`. */
export function creativeWorkNode(project: Project) {
  return {
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(realisationPath(project.slug))}#projet`,
    name: project.name,
    url: absoluteUrl(realisationPath(project.slug)),
    description: project.pitch,
    ...projectDates(project),
    creator: { "@id": SCHEMA_IDS.personne },
    image: imageObject(ogImage(project.slug)),
    about: project.disciplines.map((discipline) => ({ "@type": "Thing", name: discipline })),
    keywords: project.disciplines.join(", "),
    inLanguage: IN_LANGUAGE,
    isPartOf: { "@id": SCHEMA_IDS.site },
  };
}

/** Page service, ancrée sur `<url>#service`. */
export function serviceNode(slug: ServiceSlug, description?: string) {
  const entry = serviceCatalog[slug];
  const url = absoluteUrl(serviceHref(slug));
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: entry.name,
    serviceType: entry.serviceType,
    description,
    provider: { "@id": SCHEMA_IDS.studio },
    areaServed: site.areaServed,
    url,
    inLanguage: IN_LANGUAGE,
  };
}

/** Page simple (sommaire, à propos, mentions) : un `WebPage` relié au site. */
/**
 * Guide éditorial : un `Article` signé par le studio.
 *
 * Pas de `datePublished` inventée ailleurs que le jour de mise en ligne réel, et pas
 * d'`aggregateRating` : aucun avis vérifiable n'existe sur cette page.
 */
export function articleNode(
  path: string,
  headline: string,
  description: string,
  datePublished: string,
  dateModified = datePublished,
) {
  const url = absoluteUrl(path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    url,
    inLanguage: IN_LANGUAGE,
    mainEntityOfPage: { "@id": `${url}#page` },
    author: { "@id": SCHEMA_IDS.personne },
    publisher: { "@id": SCHEMA_IDS.studio },
    datePublished,
    dateModified,
  };
}

export function webPageNode(path: string, name: string, description?: string) {
  const url = absoluteUrl(path);
  return {
    "@type": "WebPage",
    "@id": `${url}#page`,
    name,
    description,
    url,
    inLanguage: IN_LANGUAGE,
    isPartOf: { "@id": SCHEMA_IDS.site },
    about: { "@id": SCHEMA_IDS.studio },
  };
}

/**
 * Outil gratuit rendu dans une page (calculateur) : un `WebApplication`.
 *
 * Pas d'`aggregateRating` ni d'`offers` : rien n'est vendu et aucun avis n'existe.
 * Les fourchettes affichées ne sont pas exposées non plus, pour ne pas laisser croire
 * à un prix ferme indexable.
 */
export function webApplicationNode(
  path: string,
  name: string,
  description: string,
  applicationCategory = "BusinessApplication",
) {
  const url = absoluteUrl(path);
  return {
    "@type": "WebApplication",
    "@id": `${url}#application`,
    name,
    description,
    url,
    applicationCategory,
    browserRequirements: "JavaScript activé pour le calcul ; le contenu reste lisible sans.",
    inLanguage: IN_LANGUAGE,
    isAccessibleForFree: true,
    // Outil gratuit : le brief exige `offers` avec un prix à 0.
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    isPartOf: { "@id": `${url}#page` },
    author: { "@id": SCHEMA_IDS.studio },
  };
}

export type ListEntry = { name: string; path: string };

/**
 * Liste ordonnée de pages (hub de ressources) : `ItemList` avec un `ListItem`
 * par entrée, dans l'ordre affiché à l'écran.
 */
export function itemListNode(
  path: string,
  name: string,
  entries: readonly ListEntry[],
) {
  const url = absoluteUrl(path);
  return {
    "@type": "ItemList",
    "@id": `${url}#liste`,
    name,
    numberOfItems: entries.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      url: absoluteUrl(entry.path),
    })),
  };
}

export type FaqEntry = { question: string; answer: string };

/** FAQ d'une page : `FAQPage` avec une `Question` par entrée. */
export function faqNode(path: string, entries: readonly FaqEntry[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

/**
 * Landing de vente : un `Service` avec un `OfferCatalog` de formules.
 *
 * Chaque formule porte un prix de départ réel et public, en euros HT. Pas de
 * `aggregateRating` : le studio ne collecte aucun avis vérifiable sur ces pages.
 * Les prix restent des prix de départ (le devis les précise), ce que dit aussi
 * le texte visible, donc aucune donnée structurée ne promet un prix ferme.
 */
export function serviceOffersNode(
  path: string,
  service: {
    name: string;
    serviceType: string;
    description: string;
    offers: readonly { name: string; price: number; description: string }[];
  },
) {
  const url = absoluteUrl(path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    provider: { "@id": SCHEMA_IDS.studio },
    areaServed: site.areaServed,
    url,
    inLanguage: IN_LANGUAGE,
    offers: {
      "@type": "OfferCatalog",
      name: `${service.name} : formules et prix de départ`,
      itemListElement: service.offers.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        description: offer.description,
        price: offer.price,
        priceCurrency: "EUR",
        url,
        availability: "https://schema.org/InStock",
        seller: { "@id": SCHEMA_IDS.studio },
      })),
    },
  };
}
