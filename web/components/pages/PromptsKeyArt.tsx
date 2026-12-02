import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import { KeyArtComposer } from "./KeyArtComposer";
import { KeyArtPlate } from "./KeyArtPlate";
import {
  ACTORS,
  FORMATS,
  FRAMINGS,
  LOCKED_BLOCKS,
  PALETTE_BLOCK,
  PROMPT_VERSION,
} from "./keyartV3";
import styles from "./PromptsKeyArt.module.css";

export const pageMeta = {
  title: "Composeur de prompt key art façon GTA VI",
  description:
    "Choisissez un acteur, un cadrage, un format : le prompt complet se compose sous vos yeux. Socle verrouillé, aperçu du cadre, copie en un clic.",
};

export const aeo = {
  question: "Comment écrire le prompt d’une affiche façon key art de jeu vidéo ?",
  answer:
    "On sépare ce qui définit le style de ce qui décrit la scène. Cinq blocs restent verrouillés : style master, palette en hexadécimaux, technique décrite en positif et en négatif, exclusions, caméra en contre-plongée. Quatre lignes seulement changent : format, cadrage, sujet, arrière-plan. Le prompt s’ouvre sur le style et se ferme sur « No text, no logo. », parce qu’un modèle lit le début et la fin et perd le milieu.",
};

export const faqItems = [
  {
    question: "Pourquoi les cinq blocs fixes ne sont-ils pas modifiables ?",
    answer:
      "Parce que c’est le socle qui fait tenir une série. Si la palette, la technique ou la caméra changent d’un visuel à l’autre, les dix affiches ne se ressemblent plus. Le composeur les affiche en lecture seule et ne laisse varier que le format, le cadrage, le sujet et l’arrière-plan.",
  },
  {
    question: "Faut-il joindre une image de référence ?",
    answer:
      "Oui, le prompt commence par « Image 1 is the style master ». L’image jointe donne le grain, la lumière et la finition : le texte, lui, décrit la scène. Sans référence, gardez la même palette et la même technique, mais attendez-vous à un rendu moins tenu d’un visuel à l’autre.",
  },
  {
    question: "Pourquoi rester en 4:5 alors que d’autres formats existent ?",
    answer:
      "Le style a été réglé sur ce cadre. En 2:3, en 16:9 ou en 9:16, la composition se recompose et le transfert de style baisse. Les autres formats restent utiles pour une bannière ou une story, mais la série se génère en 4:5, puis se recadre.",
  },
  {
    question: "Le prompt fonctionne-t-il avec Midjourney, DALL·E ou Nano Banana ?",
    answer:
      "La structure en blocs se transpose partout. Midjourney préfère les paramètres de format dans la commande et tronque parfois les prompts longs ; DALL·E reformule. Gardez l’ordre des blocs et la ligne finale, c’est ce qui limite la dérive. Sur un modèle qui glisse vers le comic, renforcez « never around the figures ».",
  },
  {
    question: "Que faire si le modèle écrit du texte sur la voiture ?",
    answer:
      "Ajoutez « no lettering anywhere, plain colour panels only » à la ligne BACKGROUND. La consigne finale « No text, no logo. » reste en place : elle ferme la lecture, elle ne remplace pas la précision du décor.",
  },
  {
    question: "Puis-je réutiliser ces prompts et ces visuels ?",
    answer:
      "Les prompts sont libres : copiez-les, adaptez-les, changez d’acteur. La série est un travail de fan art, sans lien avec l’éditeur du jeu, et les personnes représentées ne cautionnent pas ce travail. Aucune reproduction commerciale sans accord écrit.",
  },
];

const SOMMAIRE = [
  { href: "#composeur", label: "Le composeur" },
  { href: "#socle", label: "Le socle verrouillé" },
  { href: "#variables", label: "Cadrages et formats" },
  { href: "#pieges", label: "Les pièges" },
  { href: "#methode", label: "La méthode" },
  { href: "#faq", label: "Questions" },
];

const BLOCS = [
  {
    ordre: "01",
    nom: "STYLE MASTER",
    role: "Dit que l’image jointe est un maître de style, pas une inspiration.",
    casse: "Poster glossy, matière inventée.",
  },
  {
    ordre: "02",
    nom: "FORMAT",
    role: "Fixe le cadre et le pixel : vertical 4:5, 1024 × 1280.",
    casse: "Recadrage après coup, style dilué.",
  },
  {
    ordre: "03",
    nom: "PALETTE",
    role: "Six hex et une hiérarchie : deux teintes de fond, deux médianes, un clair, un accent.",
    casse: "Rose bonbon, violet néon.",
  },
  {
    ordre: "04",
    nom: "TECHNIQUE",
    role: "Décrit le rendu en positif et en négatif : aplats fermés, dégradés doux, trait fin localisé.",
    casse: "Comic, 3D, photo.",
  },
  {
    ordre: "05",
    nom: "NO",
    role: "Liste noire courte : contours, cel shading, peau plastique, fond flou.",
    casse: "Contours noirs autour des silhouettes.",
  },
  {
    ordre: "06",
    nom: "CAMERA",
    role: "Contre-plongée unique, dix à quinze degrés, verticales droites.",
    casse: "Trapèze, horizon flottant.",
  },
  {
    ordre: "07",
    nom: "FRAMING",
    role: "La distance et la coupe : plan large, américain, taille, gros plan, pied.",
    casse: "Personnages plein cadre, effet poster.",
  },
  {
    ordre: "08",
    nom: "SUBJECT",
    role: "Traits, tenue, accessoire tenu bas, un seul geste.",
    casse: "Pose générique, visage lisse.",
  },
  {
    ordre: "09",
    nom: "BACKGROUND",
    role: "Deux plans maximum, le reste en silhouettes, sol mouillé qui porte le ciel.",
    casse: "Décor confus, figure noyée.",
  },
  {
    ordre: "10",
    nom: "No text, no logo.",
    role: "Ferme la lecture sur la contrainte la plus dure à tenir.",
    casse: "Texte inventé sur la voiture.",
  },
];

const PIEGES = [
  {
    symptome: "Contours noirs, cel shading",
    cause: "Le modèle lit « illustration » comme « comic »",
    fix: "Renforcer « never around the figures »",
  },
  {
    symptome: "Peau plastique, fondu brillant",
    cause: "« airbrushed » mal compris",
    fix: "« matte skin, hard terminator line »",
  },
  {
    symptome: "Rose bonbon, violet néon",
    cause: "Dérive GTA Miami",
    fix: "Les hex de PALETTE, jamais un nom de couleur seul",
  },
  {
    symptome: "Texte inventé sur la voiture",
    cause: "Le modèle meuble",
    fix: "« no lettering anywhere, plain colour panels only »",
  },
  {
    symptome: "Trapèze, verticales penchées",
    cause: "Caméra mal contrainte",
    fix: "« verticals stay vertical, no keystone »",
  },
  {
    symptome: "Personnage plein cadre, effet poster",
    cause: "Pas de cadrage",
    fix: "La ligne FRAMING est obligatoire, jamais vide",
  },
  {
    symptome: "Série incohérente",
    cause: "Socle modifié entre deux prompts",
    fix: "Socle verrouillé côté page, non éditable",
  },
  {
    symptome: "Style perdu",
    cause: "Format différent de la référence",
    fix: "Rester en 4:5 pour la série",
  },
];

const METHODE = [
  {
    num: "01",
    titre: "Joindre la référence",
    texte:
      "Une planche déjà validée, en 4:5. C’est elle qui donne le grain, la lumière et la finition. Le prompt ne la remplace pas, il la prolonge.",
  },
  {
    num: "02",
    titre: "Choisir l’acteur",
    texte:
      "Trois profils livrés, ou le vôtre : nom et traits, tenue, accessoire et posture, arrière-plan. Un champ vide disparaît avec sa virgule, la phrase reste propre.",
  },
  {
    num: "03",
    titre: "Régler le cadre",
    texte:
      "Un cadrage, un format. C’est ici que se joue la différence entre un portrait et un key art : la ligne FRAMING n’est jamais vide, la caméra ne bouge jamais.",
  },
  {
    num: "04",
    titre: "Générer, puis décliner",
    texte:
      "Copier le prompt, garder l’image de référence jointe, changer uniquement le sujet et l’arrière-plan pour les visuels suivants. Le socle reste intact.",
  },
];

export function PromptsKeyArt() {
  const heros = ACTORS[0]!;

  return (
    <>
      <header className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className="wrap">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>
                Ressources · Direction artistique · Composeur {PROMPT_VERSION}
              </p>
              <h1 className={styles.heroTitle}>
                Une affiche façon <span>GTA VI</span>, et son prompt, en trois clics.
              </h1>
              <p className={styles.heroLead}>
                Choisissez un acteur, un cadrage, un format. Le style reste verrouillé, seule la
                scène change. Vous copiez le prompt, l’image se génère ailleurs : la série tient
                parce que le socle ne bouge jamais.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.heroBtn} href="#composeur">
                  Composer mon prompt <span aria-hidden="true">↓</span>
                </a>
                <a className={styles.heroLink} href="#socle">
                  Comprendre le socle
                </a>
              </div>
              <dl className={styles.heroStats}>
                <div>
                  <dt>Socle</dt>
                  <dd>5 blocs fixes</dd>
                </div>
                <div>
                  <dt>Variables</dt>
                  <dd>4 lignes</dd>
                </div>
                <div>
                  <dt>Combinaisons</dt>
                  <dd>60</dd>
                </div>
                <div>
                  <dt>Longueur</dt>
                  <dd>≈ 1 900 signes</dd>
                </div>
              </dl>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroPlate}>
                <KeyArtPlate
                  actor={heros}
                  framing="american"
                  format="4:5"
                  label="Aperçu de composition : Ajith Kumar, plan américain, format 4:5."
                  idPrefix="hero"
                />
                <div className={styles.heroPlateTop}>
                  <span>Planche 01</span>
                  <span>4:5</span>
                </div>
                <div className={styles.heroPlateBottom}>
                  <span className={styles.heroPlateName}>Ajith Kumar</span>
                  <span className={styles.heroPlateRole}>Pilote · plan américain</span>
                </div>
              </div>
              <p className={styles.heroCaption}>
                Aperçu de composition généré par la page. L’image finale se produit dans votre
                modèle, avec la référence jointe.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.composerSection} id="composeur">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>01 · Le composeur</p>
            <h2 className={styles.sectionTitle}>
              Vous choisissez la scène. Le style ne bouge pas.
            </h2>
            <p className={styles.sectionLead}>
              Tout se passe dans votre navigateur : aucun prompt n’est envoyé ni enregistré sur le
              serveur. Les cinq blocs de style sont en lecture seule, les quatre lignes variables
              se composent à droite.
            </p>
          </div>
          <KeyArtComposer />
        </div>
      </section>

      <section className="section" id="socle">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">02 · Le socle</div>
            <div>
              <h2>Dix blocs, un seul ordre</h2>
              <p>
                Un modèle lit le début et la fin, il perd le milieu. Le style doit ouvrir, la
                contrainte finale doit fermer. Entre les deux, chaque bloc remplace une intention
                par une consigne observable.
              </p>
            </div>
          </div>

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
              <div className="tableWrap">
                <table>
                  <caption>L’ordre des blocs, et ce qui casse sans chacun d’eux</caption>
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Bloc</th>
                      <th scope="col">Ce qu’il verrouille</th>
                      <th scope="col">Sans lui</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BLOCS.map((bloc) => (
                      <tr key={bloc.ordre}>
                        <td data-label="#">{bloc.ordre}</td>
                        <th scope="row" data-label="Bloc">
                          <code>{bloc.nom}</code>
                        </th>
                        <td data-label="Ce qu’il verrouille">{bloc.role}</td>
                        <td data-label="Sans lui">{bloc.casse}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3>Ce que la palette empêche</h3>
              <p>
                Six codes hexadécimaux, pas des noms de couleurs. C’est la différence entre un
                violet choisi et le violet néon que le modèle associe à Miami. La hiérarchie
                compte autant que les teintes : deux violets portent le fond, le mauve et le rose
                poudré les médianes, le crème ne sert que de lumière, et un seul accent chaud par
                image.
              </p>
              <div className={styles.swatches} aria-label="Palette du socle">
                {[
                  ["#6665A8", "periwinkle"],
                  ["#524981", "deep violet"],
                  ["#7F73B3", "lavender"],
                  ["#735270", "mauve"],
                  ["#E09FC0", "dusty pink"],
                  ["#E6DAD6", "cream"],
                ].map(([hex, nom]) => (
                  <span key={hex} className={styles.swatch}>
                    <span className={styles.puce} style={{ background: hex }} aria-hidden="true" />
                    <span className={styles.swatchHex}>{hex}</span>
                    <span className={styles.swatchName}>{nom}</span>
                  </span>
                ))}
              </div>

              <details className={styles.socleDetails}>
                <summary>Lire les cinq blocs fixes, au caractère près</summary>
                <div className={styles.socleDetailsBody}>
                  <p>
                    Ne reformulez pas ces textes. Une virgule déplacée suffit à faire glisser le
                    rendu vers le poster ou le comic.
                  </p>
                  {LOCKED_BLOCKS.map((bloc) => (
                    <div key={bloc.key} className={styles.socleBloc}>
                      <p className={styles.socleLabel}>
                        <span aria-hidden="true">🔒</span> {bloc.label}
                      </p>
                      <pre>{bloc.text}</pre>
                    </div>
                  ))}
                  <p className={styles.paletteNote}>{PALETTE_BLOCK}</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="variables">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">03 · Les variables</div>
            <div>
              <h2>Un cadrage est une distance, pas une ambiance</h2>
              <p>
                La caméra ne bouge jamais : contre-plongée, dix à quinze degrés, horizon bas,
                verticales droites. Ce qui change, c’est la distance et la coupe. Cinq presets
                suffisent à couvrir une série.
              </p>
            </div>
          </div>

          <div className={`legal ${styles.legalInner}`}>
            <div />
            <div className="prose">
              <div className="tableWrap">
                <table>
                  <caption>Les cinq cadrages, du plus large au plus serré</caption>
                  <thead>
                    <tr>
                      <th scope="col">Cadrage</th>
                      <th scope="col">Distance</th>
                      <th scope="col">Ce que la ligne impose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FRAMINGS.map((item) => (
                      <tr key={item.key}>
                        <th scope="row" data-label="Cadrage">
                          {item.label}
                        </th>
                        <td data-label="Distance">{item.distance}</td>
                        <td data-label="Ce que la ligne impose">
                          {item.text.replace(/^FRAMING: /, "")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3>Les quatre formats, et le prix du changement</h3>
              <p>
                Le format de la référence est le 4:5. Un autre cadre ne recadre pas seulement :
                il recompose. L’horizon descend, la figure change de poids, et le transfert de
                style baisse. La page le signale à chaque fois, elle ne l’interdit pas.
              </p>
              <div className={styles.formatGrid}>
                {FORMATS.map((item) => (
                  <div key={item.key} className={styles.formatCard}>
                    <span
                      className={styles.formatShape}
                      style={{ aspectRatio: String(item.ratio) }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className={styles.formatName}>{item.label}</p>
                      <p className={styles.formatText}>{item.text.replace(/^FORMAT: /, "")}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h3>Deux cohérences à surveiller</h3>
              <ul>
                <li>
                  <strong>Gros plan et décor chargé.</strong> En close-up, l’arrière-plan doit se
                  réduire à deux formes plates. Le composeur affiche un avertissement, il ne
                  bloque pas : c’est vous qui décidez.
                </li>
                <li>
                  <strong>Plan pied et robe fendue.</strong> Sur Nayanthara, le plan pied avec
                  robe à fente haute est à éviter. La note s’affiche, la page ne censure rien.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="pieges">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">04 · Les pièges</div>
            <div>
              <h2>Huit symptômes, huit correctifs</h2>
              <p>
                Ils reviennent tous au même point : demander une ambiance au lieu de décrire une
                construction. Pour chaque symptôme, la cause probable et la phrase exacte à
                ajouter.
              </p>
            </div>
          </div>

          <div className={`legal ${styles.legalInner}`}>
            <div />
            <div className="prose">
              <div className="tableWrap">
                <table>
                  <caption>Ce qu’on voit, pourquoi, et quoi écrire</caption>
                  <thead>
                    <tr>
                      <th scope="col">Symptôme</th>
                      <th scope="col">Cause</th>
                      <th scope="col">Correctif</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PIEGES.map((item) => (
                      <tr key={item.symptome}>
                        <th scope="row" data-label="Symptôme">
                          {item.symptome}
                        </th>
                        <td data-label="Cause">{item.cause}</td>
                        <td data-label="Correctif">
                          <code>{item.fix}</code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="methode">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">05 · La méthode</div>
            <div>
              <h2>Quatre gestes, dans cet ordre</h2>
              <p>
                Le prompt ne décide ni du cadrage, ni de la palette, ni de ce que vous voulez
                raconter. Il rend la décision reproductible. C’est là que se joue la différence
                entre dix essais et dix affiches.
              </p>
            </div>
          </div>

          <div className={`legal ${styles.legalInner}`}>
            <div />
            <div className="prose">
              <ol className={styles.methode}>
                {METHODE.map((etape) => (
                  <li key={etape.num}>
                    <span className={styles.methodeNum}>{etape.num}</span>
                    <div>
                      <h3>{etape.titre}</h3>
                      <p>{etape.texte}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p>
                Pour une campagne complète, le même principe sert une identité : une grille, une
                palette, des règles écrites. C’est le travail de{" "}
                <Link href={serviceHref("direction-artistique")}>direction artistique</Link>. Et si
                l’IA entre en production,{" "}
                <Link href={routes.agentsIa}>les automatisations</Link> montrent comment cadrer
                ces outils sans perdre la main sur le rendu.
              </p>

              <Faq items={faqItems} />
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
