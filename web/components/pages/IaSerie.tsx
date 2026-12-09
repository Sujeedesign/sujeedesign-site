/**
 * Bandeau de série pour le cluster IA : six pages qui se lisent dans l'ordre ou
 * séparément. Il sert de maillage interne entre les pages du cluster et évite
 * de répéter six fois la même liste dans chaque composant.
 */
import Link from "next/link";
import { routes } from "@/lib/routes";
import styles from "./IaSerie.module.css";

export type SerieItem = { href: string; titre: string; resume: string };

export const SERIE_IA: SerieItem[] = [
  {
    href: routes.guideQuelleIA,
    titre: "Quelle IA choisir",
    resume: "Le comparatif par usage, et la décision en une page.",
  },
  {
    href: routes.guideCommentFonctionneIA,
    titre: "Comment fonctionne une IA",
    resume: "Tokens, contexte, probabilités, hallucinations : la mécanique.",
  },
  {
    href: routes.guideAgentIA,
    titre: "Une IA, un agent",
    resume: "Ce qu'est un agent, ses outils, ses garde-fous.",
  },
  {
    href: routes.guideIAPourEntreprise,
    titre: "Quelle IA pour mon entreprise",
    resume: "Usages par métier, coûts réels, RGPD et AI Act.",
  },
  {
    href: routes.guideUtiliserIA,
    titre: "Utiliser ChatGPT, Claude, Gemini",
    resume: "Prise en main, dix cas concrets, prompts à copier.",
  },
  {
    href: routes.guideGlossaireIA,
    titre: "Glossaire de l'IA",
    resume: "Quarante termes définis sans jargon.",
  },
];

export function IaSerie({ current }: { current: string }) {
  const autres = SERIE_IA.filter((item) => item.href !== current);
  return (
    <aside className={styles.serie} aria-label="La série sur l'intelligence artificielle">
      <p className={styles.kick}>La série IA · six pages</p>
      <h2 className={styles.titre}>Continuer dans l&apos;ordre, ou piocher</h2>
      <ul className={styles.liste}>
        {autres.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>
              <span className={styles.itemTitre}>
                {item.titre} <span aria-hidden="true">↗</span>
              </span>
              <span className={styles.itemResume}>{item.resume}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
