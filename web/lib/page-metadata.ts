import type { Metadata } from "next";

const SITE = "Sujee Design";
const MAX_DESCRIPTION = 158;

/**
 * Cartes de partage dédiées, une par page qui réutilisait auparavant une image
 * générique (studio, réalisations, services, identité ou e-commerce).
 * Ajouter ici une entrée quand une nouvelle carte est créée ; une image
 * explicitement passée en troisième argument reste prioritaire pour les pages
 * hors de cette table.
 */
const DEDICATED_OG_IMAGES: Record<string, string> = {
  "/realisations": "/assets/img/og/og-realisations.jpg",
  "/prestations": "/assets/img/og/og-prestations.jpg",
  "/mentions-legales": "/assets/img/og/og-mentions-legales.jpg",
  "/guides": "/assets/img/og/og-guides.jpg",
  "/ressources": "/assets/img/og/og-ressources.jpg",
  "/ressources/calculateur-budget-identite": "/assets/img/og/og-calculateur-budget-identite.jpg",
  "/ressources/calculateur-site-internet": "/assets/img/og/og-calculateur-site-internet.jpg",
  "/guides/tarif-graphiste-freelance": "/assets/img/og/og-tarif-graphiste-freelance.jpg",
  "/guides/prix-logo": "/assets/img/og/og-prix-logo.jpg",
  "/ressources/modele-cahier-des-charges-site": "/assets/img/og/og-modele-cahier-des-charges-site.jpg",
  "/guides/prix-site-internet": "/assets/img/og/og-prix-site-internet.jpg",
  "/guides/prix-refonte-site": "/assets/img/og/og-prix-refonte-site.jpg",
  "/guides/agence-ou-graphiste-freelance": "/assets/img/og/og-agence-ou-graphiste-freelance.jpg",
  "/guides/logo-studio-freelance-plateforme": "/assets/img/og/og-logo-studio-freelance-plateforme.jpg",
  "/guides/quelle-ia-choisir": "/assets/img/og/og-quelle-ia-choisir.jpg",
  "/guides/comment-fonctionne-une-ia": "/assets/img/og/og-comment-fonctionne-une-ia.jpg",
  "/guides/quest-ce-qu-un-agent-ia": "/assets/img/og/og-quest-ce-qu-un-agent-ia.jpg",
  "/guides/ia-pour-mon-entreprise": "/assets/img/og/og-ia-pour-mon-entreprise.jpg",
  "/guides/utiliser-chatgpt-claude-gemini": "/assets/img/og/og-utiliser-chatgpt-claude-gemini.jpg",
  "/guides/glossaire-ia": "/assets/img/og/og-glossaire-ia.jpg",
  "/ressources/generateur-brief-identite": "/assets/img/og/og-generateur-brief-identite.jpg",
  "/ressources/tester-son-logo": "/assets/img/og/og-tester-son-logo.jpg",
  "/ressources/test-contraste-couleur": "/assets/img/og/og-test-contraste-couleur.jpg",
  "/ressources/generateur-charte-graphique": "/assets/img/og/og-generateur-charte-graphique.jpg",
  "/guides/prix-identite-visuelle": "/assets/img/og/og-prix-identite-visuelle.jpg",
  "/guides/prix-charte-graphique": "/assets/img/og/og-prix-charte-graphique.jpg",
  "/creation-site-wordpress": "/assets/img/og/og-creation-site-wordpress.jpg",
  "/creation-site-shopify": "/assets/img/og/og-creation-site-shopify.jpg",
  "/creation-site-sur-mesure": "/assets/img/og/og-creation-site-sur-mesure.jpg",
  "/services/identite-de-marque": "/assets/img/og/og-service-identite-de-marque.jpg",
  "/services/site-ecommerce": "/assets/img/og/og-service-site-ecommerce.jpg",
};

/**
 * Coupe une description à la dernière phrase complète avant la limite.
 *
 * Google tronque vers 160 caractères ; mieux vaut une phrase finie qu'un mot
 * coupé. Si la première phrase dépasse déjà la limite, on recule au dernier
 * espace et on ferme par une ellipse.
 */
export function clipDescription(text: string, max = MAX_DESCRIPTION): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [];
  let kept = "";
  for (const sentence of sentences) {
    if ((kept + sentence).trim().length > max) break;
    kept += sentence;
  }
  if (kept.trim().length >= 80) return kept.trim();

  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 0 ? space : max - 1).trimEnd()}…`;
}

/**
 * Métadonnées d'une page intérieure.
 *
 * Les titres des fichiers v5 portent déjà le suffixe « — Sujee Design » ; le gabarit du
 * layout l'ajoute aussi. On le retire ici pour éviter un doublon, et on déclare le
 * canonical, l'image de partage et les cartes sociales de la page.
 */
export function pageMetadata(
  meta: { title: string; description: string },
  path: string,
  image = "/assets/img/og/studio.jpg",
): Metadata {
  const title =
    meta.title.replace(/\s*[—–·|-]\s*Sujee Design\s*$/u, "").trim() || meta.title;
  const description = clipDescription(meta.description);
  const socialTitle = title.includes(SITE) ? title : `${title} — ${SITE}`;
  const socialImage = DEDICATED_OG_IMAGES[path] ?? image;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE,
      locale: "fr_FR",
      title: socialTitle,
      description,
      url: path,
      images: [{ url: socialImage, width: 1200, height: 630, alt: socialTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}
