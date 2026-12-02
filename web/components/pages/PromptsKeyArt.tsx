import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import { KeyArtComposer } from "./KeyArtComposer";
import { KeyArtPlate } from "./KeyArtPlate";
import { PromptCopyButton } from "./PromptCopyButton";
import {
  ACTORS,
  DEFAULT_FORMAT,
  DEFAULT_FRAMING,
  FRAMINGS,
  IMAGE_MODEL,
  LOCKED_BLOCKS,
  REFERENCE_RULE,
  PROMPT_VERSION,
  buildPrompt,
} from "./keyartV3";
import styles from "./PromptsKeyArt.module.css";

export const pageMeta = {
  title: "Composeur de prompt key art façon GTA VI",
  description:
    "Trois prompts complets prêts à copier, puis un composeur pour changer d’acteur, de cadrage et de format sans casser le style de la série.",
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
      "Oui, et ce n’est pas optionnel. Le prompt commence par « Image 1 is the style master » : l’image jointe donne le grain, la lumière et la finition, le texte ne décrit que la scène. Sans elle, la palette et la technique n’ont rien à échantillonner et le rendu part à la dérive.",
  },
  {
    question: "Pourquoi rester en 4:5 alors que d’autres formats existent ?",
    answer:
      "Le style a été réglé sur ce cadre. En 2:3, en 16:9 ou en 9:16, la composition se recompose et le transfert de style baisse. Les autres formats restent utiles pour une bannière ou une story, mais la série se génère en 4:5, puis se recadre.",
  },
  {
    question: `Le prompt fonctionne-t-il avec un autre modèle que ${IMAGE_MODEL} ?`,
    answer:
      `Non. La série a été réglée sur ${IMAGE_MODEL} : c’est ce modèle qui rend les aplats fermés, le trait fin localisé et la palette sans dérive. Ailleurs, les blocs restent lisibles mais le rendu glisse vers le comic, la 3D ou le poster brillant. Si vous changez de modèle, attendez-vous à retoucher la technique et les exclusions.`,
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

const BLOCS: Array<{
  ordre: string;
  nom: string;
  role: string;
  casse: string;
  locked: boolean;
  finale?: boolean;
}> = [
  {
    ordre: "01",
    nom: "STYLE MASTER",
    role: "Dit que l’image jointe est un maître de style, pas une inspiration.",
    casse: "Poster glossy, matière inventée.",
    locked: true,
  },
  {
    ordre: "02",
    nom: "FORMAT",
    role: "Fixe le cadre et le pixel : vertical 4:5, 1024 × 1280.",
    casse: "Recadrage après coup, style dilué.",
    locked: false,
  },
  {
    ordre: "03",
    nom: "PALETTE",
    role: "Six hex et une hiérarchie : deux teintes de fond, deux médianes, un clair, un accent.",
    casse: "Rose bonbon, violet néon.",
    locked: true,
  },
  {
    ordre: "04",
    nom: "TECHNIQUE",
    role: "Décrit le rendu en positif et en négatif : aplats fermés, dégradés doux, trait fin localisé.",
    casse: "Comic, 3D, photo.",
    locked: true,
  },
  {
    ordre: "05",
    nom: "NO",
    role: "Liste noire courte : contours, cel shading, peau plastique, fond flou.",
    casse: "Contours noirs autour des silhouettes.",
    locked: true,
  },
  {
    ordre: "06",
    nom: "CAMERA",
    role: "Contre-plongée unique, dix à quinze degrés, verticales droites.",
    casse: "Trapèze, horizon flottant.",
    locked: true,
  },
  {
    ordre: "07",
    nom: "FRAMING",
    role: "La distance et la coupe : plan large, américain, taille, gros plan, pied.",
    casse: "Personnages plein cadre, effet poster.",
    locked: false,
  },
  {
    ordre: "08",
    nom: "SUBJECT",
    role: "Traits, tenue, accessoire tenu bas, un seul geste.",
    casse: "Pose générique, visage lisse.",
    locked: false,
  },
  {
    ordre: "09",
    nom: "BACKGROUND",
    role: "Deux plans maximum, le reste en silhouettes, sol mouillé qui porte le ciel.",
    casse: "Décor confus, figure noyée.",
    locked: false,
  },
  {
    ordre: "10",
    nom: "No text, no logo.",
    role: "Ferme la lecture sur la contrainte la plus dure à tenir.",
    casse: "Texte inventé sur la voiture.",
    locked: false,
    finale: true,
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
    fix: "Ajouter « matte skin, hard terminator line »",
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
    titre: "Partir d’un prompt de la série",
    texte:
      "Copiez l’un des trois prompts complets, générez, comparez. Vous obtenez une base tenue avant de personnaliser quoi que ce soit.",
  },
  {
    num: "03",
    titre: "Changer une variable",
    texte:
      "Un cadrage, un format, un acteur. Une seule ligne à la fois : c’est la condition pour savoir ce qui a produit l’écart.",
  },
  {
    num: "04",
    titre: "Décliner sans casser",
    texte:
      "Gardez le socle tel quel et ne remplacez que le sujet et l’arrière-plan. Dix visuels plus tard, la série tient toujours.",
  },
];

const GALLERY = [
  { file: "plan-large", titre: "Plan large", meta: "caméra 8 m" },
  { file: "plan-americain", titre: "Plan américain", meta: "caméra 4 m" },
  { file: "plan-taille", titre: "Plan taille", meta: "caméra 3 m" },
  { file: "gros-plan", titre: "Gros plan", meta: "caméra 1,5 m" },
  { file: "plan-pied", titre: "Plan pied", meta: "caméra 6 m" },
];

const HEX_LIST =
  "periwinkle #6665A8, deep violet #524981, lavender #7F73B3, mauve #735270, dusty pink #E09FC0, cream #E6DAD6";

export function PromptsKeyArt() {
  const heros = ACTORS[0]!;
  const serie = ACTORS.map((actor) => ({
    actor,
    prompt: buildPrompt({
      format: DEFAULT_FORMAT,
      framing: DEFAULT_FRAMING,
      subject: actor.subject,
      background: actor.background,
    }),
  }));

  return (
    <>
      <header className={styles.hero}>
        <div className="wrap">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <div className={styles.modelBadge}>
                <span className={styles.modelMark} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                    <path d="M12 1.6l2.3 6.4 6.4 2.3-6.4 2.3L12 19l-2.3-6.4L3.3 10.3l6.4-2.3L12 1.6z" />
                  </svg>
                </span>
                <span className={styles.modelName}>{IMAGE_MODEL}</span>
                <span className={styles.modelTag}>modèle unique</span>
              </div>
              <p className={styles.kicker}>
                Ressources · Direction artistique
                <span className={styles.kickerMore}> · Composeur {PROMPT_VERSION}</span>
              </p>
              <h1 className={styles.heroTitle}>
                Une affiche façon <span>GTA VI</span>, et son prompt, en trois clics.
              </h1>
              <p className={styles.heroLead}>
                Trois prompts complets sont prêts à copier, réglés pour {IMAGE_MODEL} et pour lui
                seul. Une image de référence reste obligatoire : c’est elle que le socle
                échantillonne.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.heroBtn} href="#serie">
                  Voir la série <span aria-hidden="true">↓</span>
                </a>
                <a className={styles.heroLink} href="#composeur">
                  Composer mon prompt
                </a>
              </div>
            </div>

            <div
              className={styles.heroMedia}
              role="img"
              aria-label="Key art de la série : un duo masqué avance devant une station-service, heure bleue à Chennai."
            />
          </div>
        </div>
        <p className={styles.heroCredit}>Key art de la série · Chennai, heure bleue</p>
      </header>

      <section className={styles.rulesBand} aria-label="Conditions d’utilisation des prompts">
        <div className="wrap">
          <div className={styles.rulesGrid}>
            <div className={styles.rule}>
              <span className={styles.ruleNum}>01</span>
              <div>
                <p className={styles.ruleTitle}>Un seul modèle : {IMAGE_MODEL}</p>
                <p className={styles.ruleText}>
                  La série a été réglée sur ce modèle. Ailleurs, le rendu glisse vers le comic ou
                  le poster brillant.
                </p>
              </div>
            </div>
            <div className={styles.rule}>
              <span className={styles.ruleNum}>02</span>
              <div className={styles.ruleBody}>
                <p className={styles.ruleTitle}>Une référence obligatoire</p>
                <p className={styles.ruleText}>
                  {REFERENCE_RULE} Sans elle, le prompt n’a rien à échantillonner.
                </p>
                <div className={styles.ruleDlRow}>
                  <img
                    className={styles.ruleThumb}
                    src="/assets/keyart/hero-reference.webp"
                    alt="Aperçu de la référence : duo masqué devant une station-service, heure bleue."
                    width={160}
                    height={160}
                    loading="lazy"
                  />
                  <a
                    className={styles.ruleDl}
                    href="/assets/keyart/hero-reference.jpg"
                    download="key-art-reference.jpg"
                  >
                    Télécharger la référence
                    <span>JPG 1280 × 1280</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.serieSection} id="serie">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>01 · La série</p>
            <h2 className={styles.sectionTitle}>Trois prompts complets, prêts à copier</h2>
            <p className={styles.sectionLead}>
              Plan américain, format 4:5, une seule image de référence. Copiez le prompt, joignez
              la planche, générez. Les trois sortent du même socle : c’est ce qui fait la série.
            </p>
          </div>

          <div className={styles.serieGrid}>
            {serie.map(({ actor, prompt }, index) => (
              <article key={actor.id} className={styles.serieCard}>
                <div className={styles.serieThumb}>
                  <KeyArtPlate
                    actor={actor}
                    framing={DEFAULT_FRAMING}
                    format={DEFAULT_FORMAT}
                    label={`Aperçu de composition : ${actor.nom}, plan américain.`}
                    idPrefix={`serie-${actor.id}`}
                  />
                </div>
                <div className={styles.serieBody}>
                  <p className={styles.serieNum}>Planche {String(index + 1).padStart(2, "0")}</p>
                  <h3 className={styles.serieName}>{actor.nom}</h3>
                  <p className={styles.serieRole}>{actor.role}</p>
                  <p className={styles.serieScene}>{actor.scene}</p>
                  <PromptCopyButton
                    text={prompt}
                    filename={`prompt-keyart-${actor.id}.txt`}
                    label="Copier le prompt"
                  />
                  <details className={styles.seriePrompt}>
                    <summary>Lire le prompt complet</summary>
                    <pre>{prompt}</pre>
                  </details>
                </div>
              </article>
            ))}
          </div>

          <p className={styles.serieNote}>
            Ces trois prompts sont en plan américain et en 4:5. Pour un autre cadrage ou un autre
            format, passez par le composeur : il réécrit uniquement la ligne concernée.
          </p>
        </div>
      </section>

      <section className={styles.composerSection} id="composeur">
        <div className="wrap">
          <div className={styles.sectionHeadDark}>
            <p className={styles.sectionNum}>02 · Le composeur</p>
            <h2 className={styles.sectionTitleDark}>
              Vous choisissez la scène. Le style ne bouge pas.
            </h2>
            <p className={styles.sectionLeadDark}>
              Tout se passe dans votre navigateur : aucun prompt n’est envoyé ni enregistré sur le
              serveur. Cinq blocs sont verrouillés, quatre lignes se composent à droite.
            </p>
          </div>
          <KeyArtComposer />
        </div>
      </section>

      <section className={styles.socleSection} id="socle">
        <div className="wrap">
          <div className={styles.socleGrid}>
            <div className={styles.socleAside}>
              <p className={styles.sectionNum}>03 · Le socle</p>
              <h2 className={styles.socleTitle}>Dix blocs, un seul ordre</h2>
              <p className={styles.socleIntro}>
                Un modèle lit le début et la fin, il perd le milieu. Cinq blocs fixes ouvrent le
                prompt, une ligne finale le ferme, quatre lignes seulement décrivent la scène.
              </p>
              <div className={styles.paletteCard}>
                <p className={styles.paletteLabel}>Palette échantillonnée</p>
                <div className={styles.paletteChips}>
                  {[
                    ["#6665A8", "periwinkle"],
                    ["#524981", "deep violet"],
                    ["#7F73B3", "lavender"],
                    ["#735270", "mauve"],
                    ["#E09FC0", "dusty pink"],
                    ["#E6DAD6", "cream"],
                  ].map(([hex, nom]) => (
                    <span key={hex} className={styles.paletteChip}>
                      <span
                        className={styles.paletteDot}
                        style={{ background: hex }}
                        aria-hidden="true"
                      />
                      <span className={styles.paletteHex}>{hex}</span>
                      <span className={styles.paletteName}>{nom}</span>
                    </span>
                  ))}
                </div>
                <PromptCopyButton
                  text={HEX_LIST}
                  filename="palette-keyart.txt"
                  label="Copier la palette"
                  variant="ghost"
                />
              </div>
            </div>

            <div className={styles.blocList}>
              {BLOCS.map((bloc) => (
                <div key={bloc.ordre} className={styles.blocRow}>
                  <span className={styles.blocIndex}>{bloc.ordre}</span>
                  <div className={styles.blocContent}>
                    <p className={styles.blocName}>
                      <code>{bloc.nom}</code>
                      <span className={bloc.locked ? styles.tagLocked : bloc.finale ? styles.tagFinale : styles.tagVar}>
                        {bloc.locked ? "fixe" : bloc.finale ? "ligne finale" : "variable"}
                      </span>
                    </p>
                    <p className={styles.blocRole}>{bloc.role}</p>
                    <p className={styles.blocCasse}>
                      <span>Sans lui</span> {bloc.casse}
                    </p>
                  </div>
                </div>
              ))}
              <details className={styles.socleDetails}>
                <summary>Lire les cinq blocs fixes et la ligne finale, au caractère près</summary>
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
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.framingSection} id="cadrages">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>04 · Les cadrages</p>
            <h2 className={styles.sectionTitle}>Un cadrage est une distance, pas une ambiance</h2>
            <p className={styles.sectionLead}>
              La caméra ne bouge jamais : contre-plongée, dix à quinze degrés, horizon bas,
              verticales droites. Ce qui change, c’est la distance et la coupe.
            </p>
          </div>
        </div>
        <div className={styles.filmstrip}>
          {FRAMINGS.map((item) => (
            <figure key={item.key} className={styles.shot}>
              <div className={styles.shotPlate}>
                <KeyArtPlate
                  actor={heros}
                  framing={item.key}
                  format={DEFAULT_FORMAT}
                  label={`Cadrage ${item.label}, planche d’exemple.`}
                  idPrefix={`shot-${item.key}`}
                />
              </div>
              <figcaption>
                <span className={styles.shotName}>{item.label}</span>
                <span className={styles.shotMeta}>caméra {item.distance}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="wrap">
          <p className={styles.filmstripNote}>
            Le format de la série reste le 4:5. En 2:3, 16:9 ou 9:16, la composition se recompose
            et le transfert de style baisse : le composeur le signale à chaque changement. Ces
            cinq planches se téléchargent en grand dans <a href="#galerie">la galerie</a>.
          </p>
        </div>
      </section>

      <section className={styles.gallerySection} id="galerie">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>05 · La galerie</p>
            <h2 className={styles.sectionTitle}>Les planches, en grand, à télécharger</h2>
            <p className={styles.sectionLead}>
              Chaque cadrage existe en PNG, 1024 × 1280. Prenez-les comme fond d’écran, comme
              référence de style pour votre propre série, ou pour comparer deux compositions côte
              à côte.
            </p>
          </div>

          <div className={styles.galleryGrid}>
            {GALLERY.map((item) => (
              <figure key={item.file} className={styles.galleryCard}>
                <a
                  className={styles.galleryLink}
                  href={`/assets/keyart/${item.file}.png`}
                  download={`key-art-${item.file}.png`}
                  aria-label={`Télécharger ${item.titre}, PNG 1024 par 1280`}
                >
                  <img
                    src={`/assets/keyart/${item.file}.png`}
                    alt={`${item.titre} de la série key art, silhouette en contre-plongée.`}
                    width={1024}
                    height={1280}
                    loading="lazy"
                  />
                  <span className={styles.galleryDl}>
                    Télécharger <span aria-hidden="true">↓</span>
                  </span>
                </a>
                <figcaption className={styles.galleryMeta}>
                  <b>{item.titre}</b>
                  <span>{item.meta} · PNG 1024 × 1280</span>
                </figcaption>
              </figure>
            ))}
            <a className={styles.galleryCta} href="#composeur">
              <span className={styles.galleryCtaNum}>06</span>
              <span className={styles.galleryCtaText}>
                <b>La sixième planche, c’est la vôtre.</b>
                <span>Passez au composeur, choisissez le cadrage et repartez avec le prompt.</span>
              </span>
              <span className={styles.galleryCtaArrow} aria-hidden="true">
                ↓
              </span>
            </a>
          </div>

          <p className={styles.galleryNote}>
            Téléchargement libre pour un usage personnel : fond d’écran, maquette, référence de
            style. Pas de revente ni d’usage commercial sans accord écrit. Les visuels sont un
            travail de fan art, sans lien avec l’éditeur du jeu.
          </p>
        </div>
      </section>

      <section className={styles.trapsSection} id="pieges">
        <div className="wrap">
          <div className={styles.sectionHead}>
            <p className={styles.sectionNum}>06 · Les pièges</p>
            <h2 className={styles.sectionTitle}>Huit symptômes, huit correctifs</h2>
            <p className={styles.sectionLead}>
              Ils reviennent tous au même point : demander une ambiance au lieu de décrire une
              construction. Pour chaque symptôme, la cause probable et la phrase à ajouter.
            </p>
          </div>
          <div className={styles.trapGrid}>
            {PIEGES.map((item) => (
              <article key={item.symptome} className={styles.trapCard}>
                <h3>{item.symptome}</h3>
                <p className={styles.trapCause}>{item.cause}</p>
                <p className={styles.trapFix}>
                  <span>Correctif</span>
                  <code>{item.fix}</code>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.methodSection} id="methode">
        <div className="wrap">
          <div className={styles.methodHead}>
            <p className={styles.sectionNumDark}>07 · La méthode</p>
            <h2 className={styles.sectionTitleDark}>Quatre gestes, dans cet ordre</h2>
          </div>
          <ol className={styles.methodGrid}>
            {METHODE.map((etape) => (
              <li key={etape.num}>
                <span className={styles.methodNum}>{etape.num}</span>
                <h3>{etape.titre}</h3>
                <p>{etape.texte}</p>
              </li>
            ))}
          </ol>
          <p className={styles.methodNote}>
            Pour une campagne complète, le même principe sert une identité : une grille, une
            palette, des règles écrites. C’est le travail de{" "}
            <Link href={serviceHref("direction-artistique")}>direction artistique</Link>. Et si
            l’IA entre en production,{" "}
            <Link href={routes.agentsIa}>les automatisations</Link> montrent comment cadrer ces
            outils sans perdre la main sur le rendu.
          </p>
        </div>
      </section>

      <section className={styles.faqSection} id="faq">
        <div className="wrap">
          <Faq items={faqItems} />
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
