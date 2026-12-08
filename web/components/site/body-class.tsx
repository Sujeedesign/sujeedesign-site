"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Le v5 pose `has-dark-hero` sur `<body>` pour la seule page d'accueil.
 *
 * La classe est appliquée avant le premier rendu par un script inline dans le layout, puis
 * maintenue ici lors des navigations côté client.
 */
export function BodyClass() {
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.toggle("has-dark-hero", pathname === "/");
  }, [pathname]);

  return null;
}

/** Script bloquant placé en tête de `<body>` : évite un flash de fond clair. */
export const bodyClassScript = `if(location.pathname==="/"){document.body.classList.add("has-dark-hero")}`;

/**
 * Script bloquant placé en tête de `<head>` : `html.js` annonce que le JS est là
 * avant la première résolution de style.
 *
 * Il était posé par `site.js` (`afterInteractive`), donc après la première
 * peinture : les blocs `.rv` peints puis masqués, et Chrome recalculait le style
 * de tout le document (151 ms mesurés dans la trace t_8079b4fc, avant le LCP
 * simulé). Posé ici, la classe est déjà là quand la feuille arrive ; sans JS,
 * elle reste absente et le contenu reste visible.
 */
export const htmlClassScript = `document.documentElement.classList.add("js")`;
