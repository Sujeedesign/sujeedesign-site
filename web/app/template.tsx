import type { ReactNode } from "react";

/**
 * Fondu d'entrée à chaque navigation. `template.tsx` est remonté par Next à
 * chaque changement de route : c'est le point naturel pour une transition.
 *
 * Fait en CSS pur (et non avec un `m.div`) pour deux raisons :
 * - le rendu SSR porte déjà l'état final, donc aucun risque de page bloquée à
 *   `opacity: 0` si l'hydratation tarde ou échoue ;
 * - aucune animation JS à charger pour un simple fondu.
 * On n'anime que l'opacité : un `transform` ici créerait un bloc conteneur et
 * casserait la barre de navigation `position: fixed`.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
