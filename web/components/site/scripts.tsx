import { assetHref } from "@/lib/asset-version";

import { SiteScriptsClient } from "./scripts-client";

/**
 * Comportements de la vitrine, repris tels quels du v5.
 *
 * Le v5 charge GSAP 3.13 + ScrollTrigger avant `site.js` (pin du hero de
 * l'accueil) et `rl.js` sur la page réalisations (révélation du titre, pile de
 * cartes). Ces deux bibliothèques ne sont demandées que sur les routes qui en
 * ont besoin, et hors chemin critique : voir `scripts-client.tsx`.
 *
 * Les bibliothèques sont servies localement depuis `public/assets` : même
 * version, même comportement, aucune dépendance à un CDN tiers.
 *
 * Les scripts sont chargés avec `?v=<empreinte>` : comme les CSS, leurs noms ne
 * contiennent pas de hash, et le cache long posé dans `next.config.ts` servirait
 * une version périmée après déploiement.
 */
export function SiteScripts() {
  return (
    <SiteScriptsClient
      gsapSrc={assetHref("gsap.min.js")}
      scrollTriggerSrc={assetHref("ScrollTrigger.min.js")}
      siteSrc={assetHref("site.js")}
      animSrc={assetHref("anim.js")}
      rlSrc={assetHref("rl.js")}
    />
  );
}
