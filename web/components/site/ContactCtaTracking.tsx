"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Mesure les clics vers `/contact` depuis une landing de vente.
 *
 * Les landings WordPress, Shopify et sur mesure sont rendues côté serveur et
 * n'ont pas de bouton unique : le renvoi vers le contact vit dans le CTA
 * flottant, la navigation et le pied de page. On écoute donc les clics au
 * niveau du document (phase de capture, pour partir avant la navigation) et on
 * n'envoie que le chemin de la page et la cible, jamais de donnée personnelle.
 */
export function ContactCtaTracking({ page }: { page: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="/contact"]');
      if (!link) return;
      trackEvent("cta_devis_clique", {
        page,
        cible: link.getAttribute("href") ?? "",
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [page]);

  return null;
}
