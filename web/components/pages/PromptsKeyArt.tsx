import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import { PromptCopy } from "./PromptCopy";
import {
  blocks,
  masterPrompt,
  mistakes,
  negatives,
  palette,
  scenes,
  shortPrompt,
  tips,
  variables,
} from "./keyartPrompts";
import manifest from "@/content/keyart-gta.json";
import styles from "./PromptsKeyArt.module.css";

export const pageMeta = {
  title: "Prompts key art façon GTA : la méthode complète",
  description:
    "Le prompt complet d’une série d’affiches façon key art de jeu open-world, expliqué bloc par bloc, avec 10 scènes prêtes à adapter à votre univers.",
};

/**
 * Réponse servie en « En bref » et reprise en tête du `FAQPage` : les deux
 * textes doivent rester identiques mot pour mot.
 */
export const aeo = {
  question: "Comment faire une affiche façon key art de jeu vidéo avec une IA ?",
  answer:
    "On décrit une grille, pas une ambiance : cadrage 30/70 avec figure centrée, point de fuite unique nommé, lumière sur un seul contour, palette en codes hexadécimaux, technique décrite en positif et en négatif. Seule la ligne SCENE change d’un visuel à l’autre.",
};

export const faqItems = [
  {
    question: "Le prompt fonctionne-t-il sur Midjourney, DALL·E ou Nano Banana ?",
    answer:
      "En partie. La structure en blocs, les codes hexadécimaux et les négations se transposent tels quels. Midjourney accepte les paramètres de format dans la commande, DALL·E reformule parfois les blocs longs. Nano Banana 2.1 dérive vers le comic à contours noirs dès qu’on lui donne une image de référence : dans ce cas, rester en texte seul.",
  },
  {
    question: "Faut-il une photo de l’acteur en référence ?",
    answer:
      "Non, et c’est même ce qui évite la dérive. Le prompt texte suffit à obtenir un cadrage et une lumière cohérents. Une image de référence fait basculer certains modèles vers un rendu BD, avec des contours noirs autour des silhouettes.",
  },
  {
    question: "Combien de générations faut-il pour une affiche ?",
    answer:
      "Compter quatre à huit essais. La règle qui fait gagner du temps : une seule variable modifiée par essai. Si vous changez à la fois la pose, le décor et la lumière, vous ne saurez pas ce qui a cassé le rendu.",
  },
  {
    question: "Puis-je réutiliser ces visuels et ces prompts ?",
    answer:
      "Les prompts sont libres, recopiez-les et adaptez-les à votre projet. Les visuels de la série sont un travail de fan art, sans lien avec l’éditeur du jeu, et les personnes représentées ne cautionnent pas ce travail. Aucune reproduction commerciale sans accord écrit.",
  },
  {
    question: "Pourquoi du 4:5 et pas du 2:3 ?",
    answer:
      "Parce que la série a été réglée sur ce format. Le transfert de style dépend du cadre : en 2:3 ou en 16:9, le cadrage se déséquilibre, la ligne d’horizon descend et la lumière change de place. Générez en 4:5, recadrez ensuite si besoin.",
  },
  {
    question: "Combien de temps pour décliner dix acteurs ?",
    answer:
      "Une ligne SCENE à écrire par visuel, soit une à deux minutes de rédaction. Le temps long reste la génération et la sélection : comptez une demi-journée pour dix affiches propres, sans compter les retouches.",
  },
];

const SOMMAIRE = [
  { href: "#serie", label: "La série" },
  { href: "#prompt", label: "Le prompt complet" },
  { href: "#blocs", label: "Pourquoi il fonctionne" },
  { href: "#scenes", label: "Changer la scène" },
  { href: "#adapter", label: "Adapter à votre projet" },
  { href: "#erreurs", label: "Les six erreurs" },
  { href: "#modele", label: "Modèle et réglages" },
  { href: "#faq", label: "Questions" },
];

/** Ne garde que les visuels réellement déposés dans public/. */
function visuelsDisponibles() {
  return manifest.items.filter((item) => {
    const fichier = path.join(process.cwd(), "public", manifest.dir, item.file);
    return fs.existsSync(fichier);
  });
}

export function PromptsKeyArt() {
  const visuels = visuelsDisponibles();

  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <p className="kick">Ressources · Direction artistique</p>
            <h1 className={styles.titre}>
              Des affiches façon key&nbsp;art
              <br /> de jeu, et le <span className={styles.accent}>prompt</span>
              <br /> pour les refaire
            </h1>
            <div className={styles.headMeta}>
              <p className="intro">
                Dix acteurs tamouls, un même cadrage, un seul prompt. Le texte complet à
                copier, la logique de chaque bloc, et la méthode pour changer le sujet sans
                casser le style.
              </p>
              <p className={styles.byline}>
                Par Sujeepan Sabesan · 2 décembre 2026 · 8 min de lecture
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">En bref</div>
            <div>
              <h2>{aeo.question}</h2>
              <p>{aeo.answer}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={styles.conteneur}>
            <div className={`legal ${styles.legalInner}`}>
              <nav className="toc" aria-label="Sommaire de la page">
                <p className={styles.tocLabel}>Sommaire</p>
                {SOMMAIRE.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="prose">
                <p className={styles.lead}>
                  Une affiche de jeu vidéo ne tient pas à un style, elle tient à une
                  construction. Quand une génération rate, ce n’est presque jamais la faute du
                  modèle : c’est le cadrage qui n’a pas été décrit.
                </p>
                <p>
                  La série ci-dessous est un exercice de direction artistique : la même scène,
                  le même trottoir, la même lumière de fin de jour, dix acteurs du cinéma
                  tamoul. Le prompt est publié intégralement. Vous pouvez le copier, le
                  décliner sur votre propre sujet et l’adapter à votre marque.
                </p>

                <section id="serie" className={styles.serieBloc}>
                  <h2>La série</h2>
                  {visuels.length > 0 ? (
                    <div className={styles.galerie}>
                      {visuels.map((item) => (
                        <figure key={item.file} className={styles.shot}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={`${manifest.dir}/${item.file}`}
                            alt={`Affiche façon key art : ${item.name}. ${item.caption}`}
                            width={1024}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption>
                            <strong>{item.name}</strong> {item.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <p className={styles.encours}>
                      Les dix visuels sont en cours de production. Le prompt publié plus bas
                      produit exactement ce cadrage : ciel sur 30 %, figure centrée sur 70 %,
                      point de fuite derrière la tête.
                    </p>
                  )}
                  <p className={styles.note}>
                    Série réalisée en fan art, sans lien avec l’éditeur du jeu ni avec les
                    personnes représentées, qui ne cautionnent pas ce travail. Les visuels sont
                    des illustrations générées, pas des photographies.
                  </p>
                </section>

                <section id="prompt">
                  <h2>Le prompt complet</h2>
                  <p>
                    Il s’écrit en anglais : les modèles image y répondent plus précisément,
                    surtout sur les consignes négatives. La structure compte plus que les
                    adjectifs. Chaque bloc verrouille une décision, et l’ordre des blocs est
                    lui-même une consigne.
                  </p>

                  <div className={styles.promptCard}>
                    <div className={styles.promptHead}>
                      <span className={styles.promptLabel}>Prompt maître, scène 1</span>
                      <PromptCopy text={masterPrompt} />
                    </div>
                    <pre className={styles.promptPre}>{masterPrompt}</pre>
                  </div>

                  <div className={styles.palette} aria-label="Palette du prompt">
                    {palette.map((couleur) => (
                      <span key={couleur.hex} className={styles.swatch}>
                        <span
                          className={styles.puce}
                          style={{ backgroundColor: couleur.hex }}
                          aria-hidden="true"
                        />
                        <span className={styles.hex}>{couleur.hex}</span>
                        <span className={styles.swatchName}>{couleur.name}</span>
                      </span>
                    ))}
                  </div>

                  <details className={styles.details}>
                    <summary>Version courte, huit lignes pour débuter</summary>
                    <div className={styles.detailsBody}>
                      <p>
                        Elle garde la grille et la lumière, abandonne le détail du décor. Utile
                        pour un premier essai ou pour un modèle qui tronque les prompts longs.
                      </p>
                      <pre className={styles.promptPre}>{shortPrompt}</pre>
                      <PromptCopy text={shortPrompt} label="Copier la version courte" />
                    </div>
                  </details>

                  <details className={styles.details}>
                    <summary>Les négatifs à garder tels quels</summary>
                    <div className={styles.detailsBody}>
                      <p>
                        À coller à la fin du prompt, ou dans le champ négatif quand le modèle en
                        propose un.
                      </p>
                      <pre className={styles.promptPre}>{negatives}</pre>
                      <PromptCopy text={negatives} label="Copier les négatifs" />
                    </div>
                  </details>
                </section>

                <section id="blocs">
                  <h2>Pourquoi il fonctionne : sept blocs, sept décisions</h2>
                  <p>
                    Un modèle image ne devine pas une intention, il exécute une description.
                    Chaque bloc du prompt remplace une intention par une contrainte
                    observable. Retirez-en un, et vous verrez précisément ce qui manque.
                  </p>
                  <div className="tableWrap">
                    <table>
                      <caption>Ce que chaque bloc verrouille, et ce qui casse sans lui</caption>
                      <thead>
                        <tr>
                          <th scope="col">Bloc</th>
                          <th scope="col">Ce qu’il verrouille</th>
                          <th scope="col">Sans lui</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blocks.map((bloc) => (
                          <tr key={bloc.name}>
                            <th scope="row" data-label="Bloc">
                              <code>{bloc.name}</code>
                            </th>
                            <td data-label="Ce qu’il verrouille">{bloc.locks}</td>
                            <td data-label="Sans lui">{bloc.breaks}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Deux blocs font l’essentiel du travail : la composition en pourcentages et le
                    point de fuite unique. Ce sont aussi les deux que les prompts trouvés en
                    ligne oublient le plus souvent.
                  </p>
                </section>

                <section id="scenes">
                  <h2>Changer la scène, garder le style</h2>
                  <p>
                    La méthode tient en trois gestes. Copier le prompt maître. Descendre
                    jusqu’à la dernière ligne, celle qui commence par <code>SCENE</code>.
                    Remplacer uniquement cette ligne. Tout ce qui est au-dessus reste
                    identique, virgule comprise.
                  </p>
                  <p>
                    Voici les dix lignes de la série. Elles ne décrivent pas un portrait : elles
                    décrivent une silhouette, un vêtement, un accessoire tenu bas et une
                    intention de marche. C’est ce qui donne une scène plutôt qu’une pose.
                  </p>
                  <div className={styles.scenes}>
                    {scenes.map((scene) => (
                      <article key={scene.n} className={styles.scene}>
                        <div className={styles.sceneHead}>
                          <span className={styles.sceneNum}>
                            {String(scene.n).padStart(2, "0")}
                          </span>
                          <h3>{scene.name}</h3>
                          <PromptCopy text={`SCENE: ${scene.text}`} label="Copier" />
                        </div>
                        <p className={styles.sceneText}>
                          <code>SCENE:</code> {scene.text}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>

                <section id="adapter">
                  <h2>Adapter le prompt à votre projet</h2>
                  <p>
                    Le prompt n’est pas un modèle à admirer, c’est un système à variables. Sept
                    éléments peuvent changer sans que le style parte en morceaux. La règle :
                    une variable par génération, et on ne touche jamais à la technique.
                  </p>

                  <h3>1. Changer de ville</h3>
                  <p>
                    Remplacez le bloc <code>BACKGROUND</code>, puis repérez dans{" "}
                    <code>PERSPECTIVE</code> les lignes qui nomment le trottoir, le bord de
                    route et le rivage : elles doivent décrire le nouveau décor, sinon les
                    fuyantes contredisent l’image. Gardez la lumière et la palette.
                  </p>

                  <h3>2. Changer d’époque</h3>
                  <p>
                    Jouez sur les vêtements, la voiture et les détails du décor. Ne touchez pas
                    à <code>TECHNIQUE</code> : une affiche années 1970 garde les mêmes aplats et
                    le même trait fin, c’est ce qui la rend lisible.
                  </p>

                  <h3>3. Changer de palette</h3>
                  <p>
                    Remplacez les six codes hexadécimaux par ceux de votre charte, en
                    conservant la hiérarchie : cinq teintes et un clair. Si vous nommez les
                    couleurs en mots, le modèle dérive vers le néon ou le pastel.
                  </p>

                  <h3>4. Passer en vertical 9:16</h3>
                  <p>
                    Le format change la grille, pas seulement le cadre. Passez le ciel à 25 %
                    et la figure à 75 %, gardez un seul point de fuite et vérifiez que
                    l’horizon reste derrière la tête. Un simple recadrage ne suffit pas.
                  </p>

                  <h3>5. Décliner pour une marque</h3>
                  <p>
                    Remplacez la personne par un persona : un artisan, une fondatrice, un
                    personnage illustré. Même cadrage, même accessoire tenu bas, même lumière.
                    C’est la partie la plus utile pour une campagne : la série tient parce que
                    la grille ne bouge pas.
                  </p>

                  <div className="tableWrap">
                    <table>
                      <caption>Quoi changer, quoi préserver</caption>
                      <thead>
                        <tr>
                          <th scope="col">Variable</th>
                          <th scope="col">Ligne à changer</th>
                          <th scope="col">Exemple</th>
                          <th scope="col">À ne pas toucher</th>
                        </tr>
                      </thead>
                      <tbody>
                        {variables.map((row) => (
                          <tr key={row.variable}>
                            <th scope="row" data-label="Variable">
                              {row.variable}
                            </th>
                            <td data-label="Ligne à changer">{row.line}</td>
                            <td data-label="Exemple">{row.example}</td>
                            <td data-label="À ne pas toucher">{row.keep}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section id="erreurs">
                  <h2>Les six erreurs qui donnent une affiche générique</h2>
                  <p>
                    Elles reviennent toutes au même point : demander une ambiance au lieu de
                    décrire une construction. Pour chacune, le symptôme visible et le correctif
                    exact.
                  </p>
                  <ol className={styles.erreurs}>
                    {mistakes.map((erreur) => (
                      <li key={erreur.title}>
                        <h3>{erreur.title}</h3>
                        <p>
                          <strong>Symptôme.</strong> {erreur.symptom}
                        </p>
                        <p>
                          <strong>Correctif.</strong> {erreur.fix}
                        </p>
                      </li>
                    ))}
                  </ol>
                </section>

                <section id="modele">
                  <h2>Modèle, format et réglages</h2>
                  <p>
                    Ces réglages sont ceux qui ont produit la série. Ils ne sont pas
                    universels : un autre modèle demandera un autre dosage, mais la structure
                    du prompt reste valable.
                  </p>
                  <ul className={styles.tips}>
                    {tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                  <p>
                    Un dernier point, qui n’est pas technique : ces affiches sont un travail de
                    direction artistique. Le prompt les rend reproductibles, il ne décide ni du
                    cadrage, ni de la palette, ni de ce qu’on veut raconter. C’est là que se
                    joue la différence entre dix essais et dix affiches.
                  </p>
                  <p>
                    Si vous voulez la même rigueur sur une identité complète,{" "}
                    <Link href={serviceHref("direction-artistique")}>
                      la direction artistique
                    </Link>{" "}
                    part du même principe : une grille, une palette, des règles écrites. Et si
                    vous utilisez l’IA en production,{" "}
                    <Link href={routes.agentsIa}>les automatisations</Link> montrent comment
                    cadrer ces outils sans perdre la main sur le rendu.
                  </p>
                </section>

                <Faq items={faqItems} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="wrap">
          <div className="bandcta bandcta--dark cta-glow">
            <div className="glow" aria-hidden="true" />
            <div className={styles.ctaCopy}>
              <p>Un prompt vous donne une image. Une direction artistique vous donne une série.</p>
              <p className={styles.ctaText}>
                Cadrage, palette, règles de déclinaison : le même travail sert une campagne, un
                site ou une identité complète. Parlons de ce que vous voulez produire.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Parler de votre projet <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={routes.agentsIa}>
                Voir l’offre IA et automatisations
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
