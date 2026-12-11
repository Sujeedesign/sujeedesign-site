/**
 * Bandeau de série pour le cluster IA : six pages qui se lisent dans l'ordre ou
 * séparément. Il sert de maillage interne entre les pages du cluster et évite
 * de répéter six fois la même liste dans chaque composant.
 */
import Link from "next/link";
import { routes } from "@/lib/routes";
import styles from "./IaSerie.module.css";

export type SerieItem = {
  href: string;
  titre: string;
  resume: string;
  /** Nom de base des couvertures 480/800/1200 dans /assets/img/covers. */
  cover: string;
  alt: string;
};

export const SERIE_IA: SerieItem[] = [
  {
    href: routes.guideQuelleIA,
    titre: "Quelle IA choisir",
    resume: "Le comparatif par usage, et la décision en une page.",
    cover: "ia",
    alt: "Couverture du guide : quatre cartes GPT, Claude, Gemini et Grok sur fond clair.",
  },
  {
    href: routes.guideCommentFonctionneIA,
    titre: "Comment fonctionne une IA",
    resume: "Tokens, contexte, probabilités, hallucinations : la mécanique.",
    cover: "ia-fonctionnement",
    alt: "Couverture du guide : une phrase découpée en tokens, dont un surligné.",
  },
  {
    href: routes.guideAgentIA,
    titre: "Une IA, un agent",
    resume: "Ce qu'est un agent, ses outils, ses garde-fous.",
    cover: "ia-agent",
    alt: "Couverture du guide : trois blocs numérotés but, outils, boucle.",
  },
  {
    href: routes.guideIAPourEntreprise,
    titre: "Quelle IA pour mon entreprise",
    resume: "Usages par métier, coûts réels, RGPD et AI Act.",
    cover: "ia-entreprise",
    alt: "Couverture du guide : six usages métier en cases, quatre cochées.",
  },
  {
    href: routes.guideUtiliserIA,
    titre: "Utiliser ChatGPT, Claude, Gemini",
    resume: "Prise en main, dix cas concrets, prompts à copier.",
    cover: "ia-utiliser",
    alt: "Couverture du guide : champ de prompt et colonne des trois modèles.",
  },
  {
    href: routes.guideGlossaireIA,
    titre: "Glossaire de l'IA",
    resume: "Quarante termes définis sans jargon.",
    cover: "ia-glossaire",
    alt: "Couverture du guide : index de lettres en grille et titre Glossaire de l'IA.",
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
