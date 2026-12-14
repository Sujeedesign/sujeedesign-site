import type { NextConfig } from "next";

/**
 * Redirections permanentes.
 *
 * Le v5 remplace intégralement l'ancien site : la préversion `/v5` disparaît au profit de la
 * racine. Deux familles d'URL héritées sont reprises ici :
 *
 * 1. les fichiers du site statique historique (`/index.html`, `/apropos.html`, …) ;
 * 2. les adresses du site FastAPI qui tourne aujourd'hui (`/services/identite`,
 *    `/realisations/vaasam-paris`, …), relevées dans `seed/content.json` et dans la table
 *    `redirections`. Les slugs du v5 n'étant pas ceux de l'ancien site, ces renvois sont
 *    indispensables pour ne pas casser le référencement.
 */
const legacyUrls: Array<{ source: string; destination: string }> = [
  // Site statique historique
  { source: "/index.html", destination: "/" },
  { source: "/realisations.html", destination: "/realisations" },
  { source: "/services.html", destination: "/prestations" },
  { source: "/apropos.html", destination: "/a-propos" },
  { source: "/mentions-legales.html", destination: "/mentions-legales" },
  { source: "/identite.html", destination: "/services/identite-de-marque" },
  { source: "/creation-visuelle.html", destination: "/services/direction-artistique" },
  { source: "/web.html", destination: "/services/site-ecommerce" },
  { source: "/marketing.html", destination: "/services/contenu-reseaux" },
  { source: "/ia.html", destination: "/agents-ia" },
  { source: "/projet-vaasam.html", destination: "/realisations" },
  { source: "/projet-rfa.html", destination: "/realisations" },
  { source: "/projet-ia.html", destination: "/agents-ia" },
  { source: "/projet-formation.html", destination: "/a-propos" },

  // Projets retirés (démonstrations, puis Vaasam mis de côté) : leurs
  // anciennes adresses pointent vers le sommaire au lieu de renvoyer 404.
  { source: "/realisations/vaasam", destination: "/realisations" },
  { source: "/realisations/rfa", destination: "/realisations" },
  { source: "/realisations/atelier-24", destination: "/realisations" },
  { source: "/realisations/atelier-24-dix-ans", destination: "/realisations" },
  { source: "/realisations/mpt", destination: "/realisations" },
  { source: "/realisations/psw", destination: "/realisations" },

  // Site FastAPI en production (slugs antérieurs au v5)
  { source: "/services/identite", destination: "/services/identite-de-marque" },
  { source: "/services/creation-visuelle", destination: "/services/direction-artistique" },
  { source: "/services/web", destination: "/services/site-ecommerce" },
  { source: "/services/marketing", destination: "/services/contenu-reseaux" },
  { source: "/services/ia", destination: "/agents-ia" },
  { source: "/services/agents-ia", destination: "/agents-ia" },
  { source: "/realisations/vaasam-paris", destination: "/realisations" },
  { source: "/realisations/resto-franchise-africain", destination: "/realisations" },
  { source: "/realisations/solutions-ia-automations", destination: "/agents-ia" },
  { source: "/realisations/formation-ui-ux-pao", destination: "/a-propos" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  // La normalisation du slash final est faite dans `middleware.ts` : sinon Next
  // renvoie `/v5/` en 308 vers `/v5` avant de pouvoir appliquer le 301 direct.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      // Back office déplacé sur son propre domaine : l'apex ne sert plus aucune
      // page d'administration, il redirige les favoris et liens hérités.
      { source: "/admin", destination: "https://admin.sujeedesign.com/", permanent: true },
      {
        source: "/admin/:path*",
        destination: "https://admin.sujeedesign.com/:path*",
        permanent: true,
      },
      {
        source: "/static-admin/:path*",
        destination: "https://admin.sujeedesign.com/static-admin/:path*",
        permanent: true,
      },
      // Ancienne URL accentuée de la proposition Polyrésine : une seule adresse
      // valide, /propositions/polyresine (sans accent).
      { source: "/propositions/polyrésine", destination: "/propositions/polyresine", permanent: true },
      { source: "/propositions/polyr%C3%A9sine", destination: "/propositions/polyresine", permanent: true },
      // Hub des prestations déplacé sur /prestations : Google n'indexait pas
      // /services malgré une dizaine de demandes manuelles. Les fiches
      // /services/<slug>, elles, restent en place et ne sont pas concernées.
      { source: "/services", destination: "/prestations", statusCode: 301 },
      // Guide « agence ou freelance » renommé : Google n'a jamais crawlé
      // /guides/agence-ou-freelance (état « Détectée, non indexée », aucune
      // récupération du 12 nov. au 14 déc. 2026) malgré neuf demandes
      // d'indexation. Nouvelle adresse, et l'ancienne redirige en 301.
      {
        source: "/guides/agence-ou-freelance",
        destination: "/guides/agence-ou-graphiste-freelance",
        statusCode: 301,
      },
      // Préversion /v5 : chaque page rejoint son équivalent à la racine.
      { source: "/v5", destination: "/", statusCode: 301 },
      { source: "/v5/index.html", destination: "/", statusCode: 301 },
      { source: "/v5/a-propos.html", destination: "/a-propos", statusCode: 301 },
      { source: "/v5/agents-ia.html", destination: "/agents-ia", statusCode: 301 },
      { source: "/v5/realisations.html", destination: "/realisations", statusCode: 301 },
      { source: "/v5/projet.html", destination: "/realisations", statusCode: 301 },
      { source: "/v5/services.html", destination: "/prestations", statusCode: 301 },
      {
        source: "/v5/service-identite.html",
        destination: "/services/identite-de-marque",
        statusCode: 301,
      },
      {
        source: "/v5/service-direction-artistique.html",
        destination: "/services/direction-artistique",
        statusCode: 301,
      },
      {
        source: "/v5/service-site-ecommerce.html",
        destination: "/services/site-ecommerce",
        statusCode: 301,
      },
      {
        source: "/v5/service-contenu.html",
        destination: "/services/contenu-reseaux",
        statusCode: 301,
      },
      { source: "/v5/mentions-legales.html", destination: "/mentions-legales", statusCode: 301 },
      // Ancienne page contact statique : renvoie vers la nouvelle page dédiée.
      { source: "/contact.html", destination: "/contact", statusCode: 301 },
      { source: "/v5/:path*", destination: "/", statusCode: 301 },
      ...legacyUrls.map((url) => ({ ...url, statusCode: 301 as const })),
      // Filet de sécurité : une ancienne page statique en .html non listée
      // ci-dessus rejoint son équivalent sans extension (/a-propos.html ->
      // /a-propos) au lieu de tomber en 404. Placé en dernier pour ne jamais
      // court-circuiter une règle explicite.
      { source: "/:page.html", destination: "/:page", statusCode: 301 },
    ];
  },
  /**
   * En-têtes HTTP.
   *
   * Les fichiers de `public/` sont servis par Next avec `Cache-Control: public,
   * max-age=0` : chaque visite revalide images et feuilles de style. On pose un
   * cache long ici.
   *
   * Attention aux CSS : leur nom ne contient pas de hash, donc un `max-age` long
   * servirait une feuille périmée après déploiement. Deux garde-fous :
   *   1. `layout.tsx` les charge avec `?v=<empreinte du contenu>` (lib/asset-version.ts),
   *      qui change à chaque modification du fichier ;
   *   2. `stale-while-revalidate` laisse le navigateur rafraîchir en tâche de fond.
   * Les images de projets gardent leur nom d'origine : on reste à 30 jours, sans
   * `immutable`, et un déploiement qui remplace un fichier est donc revalidé au
   * plus tard au bout de la fenêtre de revalidation.
   */
  async headers() {
    const longCache = "public, max-age=2592000, stale-while-revalidate=604800";
    return [
      // HSTS : six mois, sans `includeSubDomains` ni `preload` tant que tous les
      // sous-domaines ne sont pas servis en https. Ignoré en http par les navigateurs.
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=15552000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Le back office affiche le site en aperçu : on autorise ce seul
          // ancêtre au lieu de bloquer tout iframe (ce que ferait XFO).
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://admin.sujeedesign.com https://sujeedesign.com",
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
      // Pages HTML : toujours revalidées, pour qu'un déploiement soit visible
      // immédiatement (les assets, eux, restent en cache long ci-dessous).
      {
        source: "/((?!_next/|assets/|static-admin/|bo/|api/|admin|medias/|robots.txt|sitemap.xml|favicon).*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
      // Back office : jamais indexé, même si robots.txt le bloque déjà. On couvre
      // /admin et tout son sous-arbre, y compris les pages servies par la rewrite
      // vers FastAPI, pour que l'en-tête survive au proxy.
      {
        source: "/admin",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      // Propositions clients : jamais indexées ni suivies. Les pages portent déjà
      // une balise meta, l'en-tête couvre aussi les assets et les variantes d'URL.
      {
        source: "/propositions/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // Images du site (projets, partages).
      { source: "/assets/img/:path*", headers: [{ key: "Cache-Control", value: longCache }] },
      // Photographies et portraits posés à la racine de /assets.
      { source: "/assets/sujeepan_sabesan.jpg", headers: [{ key: "Cache-Control", value: longCache }] },
      // Feuilles de style du v5, versionnées par query (voir layout.tsx).
      // Feuille unique concaténée au build (voir scripts/build-css.mjs), versionnée par query.
      { source: "/assets/app.css", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/site.css", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/light.css", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/ds.css", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/anim.css", headers: [{ key: "Cache-Control", value: longCache }] },
      // Scripts du v5, versionnés par query eux aussi (voir components/site/scripts.tsx).
      { source: "/assets/gsap.min.js", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/ScrollTrigger.min.js", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/site.js", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/anim.js", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/rl.js", headers: [{ key: "Cache-Control", value: longCache }] },
      // Polices : même politique, elles ne changent pas entre deux déploiements.
      { source: "/assets/fonts/:path*", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/assets/fonts.css", headers: [{ key: "Cache-Control", value: longCache }] },
      // (Pas de règle ici pour `/medias` : les en-têtes de `headers()` ne
      // s'appliquent pas aux rewrites externes. Le cache de ces images est posé
      // par FastAPI, voir app/main.py.)
    ];
  },
  /**
   * Back office : le domaine public est servi par Next, l'administration tourne dans
   * son propre conteneur FastAPI. On relaie ici ce qui lui appartient pour qu'elle
   * reste accessible sur `sujeedesign.com/admin`, avec une seule origine, un seul
   * certificat et des cookies de session sans problème de SameSite.
   *
   * `ADMIN_ORIGIN` est lu au build : les rewrites sont figés dans routes-manifest.
   * Pour changer de cible, il faut donc redéployer avec la nouvelle valeur.
   */
  async rewrites() {
    const admin = (
      process.env.ADMIN_ORIGIN || "https://admin.sujeedesign.com"
    ).replace(/\/+$/, "");
    return {
      beforeFiles: [
        // Le back office vit sur son propre domaine depuis le 12/11 : plus de
        // pages ni d'assets d'administration relayés par l'apex. Les liens
        // hérités sont redirigés (voir `redirects()`), seules les données que
        // le site public consomme restent ici.
        { source: "/medias/:path*", destination: `${admin}/medias/:path*` },
        // Agent de contact : la page publique parle à FastAPI par la même origine.
        { source: "/api/agent/:path*", destination: `${admin}/api/agent/:path*` },
        // Barre d'édition du site : elle interroge la session et publie.
        { source: "/api/editor/:path*", destination: `${admin}/api/editor/:path*` },
        // Suivi de consultation des propositions clients (voir app/tracking.py).
        { source: "/api/track/:path*", destination: `${admin}/api/track/:path*` },
      ],
      // Proposition N2E : page statique autonome dans `public/propositions/n2e/`.
      // Next la sert avec son extension ; cette rewrite donne l'URL propre.
      // (`/propositions/n2e/` est ramené en 308 vers `/propositions/n2e` par
      // `middleware.ts`, donc un seul saut.)
      // afterFiles : la règle ne s'applique que si aucun fichier ne correspond.
      afterFiles: [
        // Aucun sommaire : /propositions ne liste plus les clients (404).
        { source: "/propositions/n2e", destination: "/propositions/n2e/index.html" },
        // Refonte Dimension Nouvelle : même principe, page statique autonome.
        {
          source: "/propositions/dimension-nouvelle",
          destination: "/propositions/dimension-nouvelle/index.html",
        },
        // Pas de sommaire public : les propositions ne sont pas listées.
        {
          source: "/propositions/polyresine",
          destination: "/propositions/polyresine/index.html",
        },
        // SEI (Service Entretien Incendie) : projection de site, page autonome.
        {
          source: "/propositions/sei",
          destination: "/propositions/sei/index.html",
        },
        // À la Prunelle de mes ongle'S : diagnostic perceptuel et refonte.
        {
          source: "/propositions/prunelle",
          destination: "/propositions/prunelle/index.html",
        },
        // Institut JL : déclinaison de l'architecture Prunelle.
        {
          source: "/propositions/institut-jl",
          destination: "/propositions/institut-jl/index.html",
        },
        // L'URL accentuée n'existe pas : /propositions/polyresine est la seule
        // adresse (voir les redirects permanents plus bas).
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
