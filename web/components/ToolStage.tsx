/**
 * Scène d'outil : bande pleine largeur, juste sous le hero d'une page ressource.
 *
 * Reprend la grammaire de la bande « composeur » de /ressources/prompts-key-art-gta :
 * fond noir (#0a0a09), halos vermillon, filets à 1 px, étiquettes mono et accent
 * #ff4b1f. Le composant ne fait que poser le décor et redistribuer les jetons de
 * thème en version sombre : les îlots clients (calculateur, générateur, testeur)
 * gardent leur propre CSS et se contentent d'hériter.
 */
import type { ReactNode } from "react";
import styles from "./ToolStage.module.css";

type ToolStageProps = {
  /** Ancre du sommaire (`#outil`, `#calculateur`...). */
  id: string;
  /** Étiquette mono au-dessus du titre. */
  eyebrow: string;
  title: ReactNode;
  /** Une phrase d'explication, affichée à droite du titre sur grand écran. */
  lead?: ReactNode;
  children: ReactNode;
};

export function ToolStage({ id, eyebrow, title, lead, children }: ToolStageProps) {
  return (
    <section className={styles.stage} id={id} aria-labelledby={`${id}-titre`}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.headMain}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={styles.title} id={`${id}-titre`}>
              {title}
            </h2>
          </div>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </section>
  );
}
