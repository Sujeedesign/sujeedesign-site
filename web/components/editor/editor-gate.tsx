"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";

/**
 * Point d'entrée unique des outils d'édition côté vitrine.
 *
 * `AdminBar` (~290 lignes) et `EditorRuntime` (~570 lignes) étaient montés dans
 * le layout pour tous les visiteurs : leur code partait dans le bundle initial
 * alors qu'un visiteur anonyme n'en voit jamais une ligne (les deux composants
 * rendent `null` tant qu'aucun cookie d'admin n'existe). Ils sont maintenant
 * chargés à la demande, uniquement si le marqueur `sjd_admin_ui` ou `sjd_edit`
 * est présent. Le bandeau apparaissait déjà après hydratation : l'édition en
 * place n'est donc pas décalée.
 */

const MARKERS = ["sjd_admin_ui", "sjd_edit"];

function hasMarker(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((part) => {
    const name = part.split("=")[0]?.trim();
    return name !== undefined && MARKERS.includes(name);
  });
}

type EditorParts = {
  bar: ComponentType;
  runtime: ComponentType;
};

export function EditorGate(): ReactNode {
  const [parts, setParts] = useState<EditorParts | null>(null);

  useEffect(() => {
    if (!hasMarker()) return;
    let alive = true;
    void Promise.all([import("./AdminBar"), import("./EditorRuntime")])
      .then(([barModule, runtimeModule]) => {
        if (!alive) return;
        setParts({ bar: barModule.default, runtime: runtimeModule.default });
      })
      .catch(() => {
        /* outils internes : leur absence ne doit rien bloquer côté public */
      });
    return () => {
      alive = false;
    };
  }, []);

  if (!parts) return null;
  const Bar = parts.bar;
  const Runtime = parts.runtime;
  return (
    <>
      <Bar />
      <Runtime />
    </>
  );
}
