"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Mesure les intentions de contact sur **toutes** les pages.
 *
 * Avant, seul un écouteur monté sur les trois landings de vente comptait les
 * clics vers /contact : sur le reste du site, un clic sur « Parlons de votre
 * besoin », sur le mail ou sur le téléphone ne laissait aucune trace. On écoute
 * donc au niveau du document, en phase de capture pour partir avant la
 * navigation, et on ne transmet que des valeurs anonymes : le chemin de la page
 * et la cible du lien, jamais de donnée personnelle.
 *
 * Trois événements, trois intentions distinctes :
 * - `cta_devis_clique` : un lien vers /contact ;
 * - `contact_mail_clique` : un lien mailto ;
 * - `contact_tel_clique` : un lien tel.
 */
export function TrackCtas() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.getAttribute("href") ?? "";
      const page = window.location.pathname;
      // Un lien vers /contact depuis la page contact elle-même n'a pas de sens.
      if (href.startsWith("/contact") && page !== "/contact") {
        trackEvent("cta_devis_clique", { page, cible: href });
        return;
      }
      if (href.startsWith("mailto:")) {
        trackEvent("contact_mail_clique", { page });
        return;
      }
      if (href.startsWith("tel:")) {
        trackEvent("contact_tel_clique", { page });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
