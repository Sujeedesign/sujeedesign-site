/**
 * Visuel des prestations (fiches services et liste `/services`).
 *
 * Le même master existe en WebP (480 / 960 / 1400 px) et en JPEG. Le WebP passe
 * en premier, le JPEG reste le repli ; le navigateur choisit selon la largeur
 * rendue et ne télécharge plus le 1400 px d'office.
 *
 * Sur une fiche service l'image est le LCP : `priority` (défaut) pose
 * `fetchpriority="high"` et décode l'image en synchrone (`decoding="sync"`) :
 * en asynchrone, le décodage peut tomber un ou deux frames après la peinture
 * et repousser le LCP. Dans la liste, les visuels sont sous la ligne de
 * flottaison : `loading="lazy"`, priorité basse et décodage asynchrone.
 *
 * `width`/`height` + `aspect-ratio` en CSS réservent la place (CLS).
 */
type Props = {
  /** Suffixe du fichier : `svc-<slug>-2026[-480|-960|-1400].webp`. */
  slug: string;
  alt: string;
  /** Largeur rendue par le conteneur. Défaut : le visuel de tête d'une fiche. */
  sizes?: string;
  /** `false` pour une vignette de liste (pas le LCP de la page). */
  priority?: boolean;
  loading?: "eager" | "lazy";
};

const WIDTHS = [480, 960, 1400] as const;

export function ServiceHeroPicture({
  slug,
  alt,
  sizes = "(max-width: 1000px) 100vw, 532px",
  priority = true,
  loading,
}: Props) {
  const base = `/assets/img/svc-${slug}-2026`;
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(", ")}
        sizes={sizes}
      />
      <img
        src={`${base}.jpg`}
        alt={alt}
        width={1400}
        height={933}
        sizes={sizes}
        loading={loading}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
