import Link from "next/link";
import { routes } from "@/lib/routes";
import styles from "./RessourcesHub.module.css";

export const pageMeta = {
  title: "Ressources gratuites : guides de prix et outils",
  description:
    "Neuf outils gratuits pour cadrer un projet : guides de prix, calculateurs, test de logo, contraste, brief, charte, cahier des charges et prompts.",
};

/**
 * Réponse courte servie sous le chapeau et reprise telle quelle dans le
 * `FAQPage` de la page : les deux textes doivent rester identiques.
 */
export const pageAeo = {
  question: "Par où commencer quand on veut refaire son logo ou son site ?",
  answer:
    "Par situer le besoin et le budget avant de demander un devis. Trois étapes suffisent : lire le guide de prix correspondant, logo, site, identité ou charte, pour connaître les fourchettes et ce qui les fait varier ; passer le projet au calculateur de budget pour obtenir une fourchette poste par poste ; puis remplir le générateur de brief ou le cahier des charges, qui deviennent la base du devis. Si un logo existe déjà, le test de logo et le test de contraste disent ce qui peut être gardé. Ces outils sont gratuits, sans inscription et sans e-mail.",
};

type Cover =
  | "cahier-des-charges"
  | "creer-un-logo"
  | "identite-visuelle"
  | "site-internet"
  | "brief-identite"
  | "testeur-de-logo"
  | "charte-graphique"
  | "outil-site-types";

type Entree = {
  href: string;
  num: string;
  kind: string;
  title: string;
  text: string;
  more: string;
  cover?: Cover;
  alt?: string;
};

/** Trois pages pour situer un budget. */
const BUDGET: Entree[] = [
  {
    href: routes.calculateurBudgetIdentite,
    num: "01",
    kind: "Calculateur",
    title: "Budget d'une identité visuelle",
    text:
      "Sept points de départ, six options, une fourchette en trente secondes, calculée ligne par ligne.",
    more: "Estimer un budget",
    cover: "identite-visuelle",
    alt: "Planche de construction d'un logo annotée sur un bureau de studio, avec nuancier, tablette graphique et carnet de croquis.",
  },
  {
    href: routes.calculateurBudgetSite,
    num: "02",
    kind: "Calculateur",
    title: "Budget d'un site web",
    text:
      "Cinq points de départ, six options, une fourchette pour un site vitrine, une boutique ou une refonte.",
    more: "Estimer un budget",
    cover: "site-internet",
    alt: "Ordinateur portable ouvert sur la page d'accueil d'un site, sur un bureau clair.",
  },
  {
    href: routes.calculateurSiteInternet,
    num: "03",
    kind: "Calculateur",
    title: "Prix d'un site par type",
    text:
      "Quatre types de site, douze formules : le prix de départ, le délai et ce qui est compris, en deux clics.",
    more: "Comparer les types de site",
    cover: "outil-site-types",
    alt:
      "Carte du calculateur : titre Prix d'un site par type et trois lignes de prix, WordPress, Shopify et refonte.",
  },
  {
    href: routes.guidePrixLogo,
    num: "04",
    kind: "Guide",
    title: "Prix d'un logo professionnel en 2026",
    text:
      "Quatre paliers de prix, le temps de travail réel et ce qui manque dans un devis à 200 €.",
    more: "Lire le guide",
    cover: "creer-un-logo",
    alt: "Graphiste dessinant un logo sur une tablette, devant un écran de création vectorielle.",
  },
  {
    href: routes.guidePrixSite,
    num: "05",
    kind: "Guide",
    title: "Prix d'un site vitrine en 2026",
    text:
      "Les paliers du marché, les coûts récurrents que personne n'annonce et le prix réel d'un site vitrine.",
    more: "Lire le guide",
    cover: "site-internet",
    alt: "Ordinateur portable ouvert sur la page d'accueil d'un site, sur un bureau clair.",
  },
];

/** Quatre pages pour préparer et vérifier. */
const PREPARER: Entree[] = [
  {
    href: routes.testerSonLogo,
    num: "06",
    kind: "Diagnostic",
    title: "Tester son logo et générer son favicon",
    text:
      "Votre logo à 16 px, en gris, en un seul ton, puis son favicon prêt à télécharger. Le fichier reste dans votre navigateur.",
    more: "Tester le logo",
    cover: "testeur-de-logo",
    alt: "Tablette et téléphone affichant un diagnostic de logo, sur un bureau.",
  },
  {
    href: routes.testContraste,
    num: "07",
    kind: "Vérificateur",
    title: "Test de contraste WCAG",
    text:
      "Deux couleurs, un rapport, les seuils AA et AAA, et la simulation de daltonisme. Sans inscription.",
    more: "Vérifier un contraste",
    cover: "identite-visuelle",
    alt: "Nuancier de couleurs et échantillons typographiques posés sur un bureau de studio.",
  },
  {
    href: routes.generateurBriefIdentite,
    num: "08",
    kind: "Outil",
    title: "Générateur de brief identité",
    text:
      "Dix questions pour écrire un brief propre, avec ce qui bloque un projet. Export en PDF.",
    more: "Rédiger un brief",
    cover: "brief-identite",
    alt: "Ordinateur portable affichant un formulaire de brief identité avec export PDF, sur un bureau.",
  },
  {
    href: routes.modeleCahierDesCharges,
    num: "09",
    kind: "Modèle",
    title: "Cahier des charges de site",
    text:
      "Douze blocs à remplir avant de demander un devis. DOCX et PDF, sans inscription.",
    more: "Télécharger le modèle",
    cover: "cahier-des-charges",
    alt: "Ordinateur portable affichant la couverture d'un cahier des charges de site internet, dans un bureau.",
  },
  {
    href: routes.generateurCharte,
    num: "10",
    kind: "Générateur",
    title: "Générateur de charte graphique",
    text:
      "Trois couleurs, dix tons chacune, une paire typographique et des contrastes vérifiés. Export PNG, CSS et JSON, tout dans le navigateur.",
    more: "Construire ma palette",
    cover: "charte-graphique",
    alt: "Planche de charte graphique : rampes de couleur, spécimen typographique et bouton vermillon sur fond clair.",
  },
  {
    href: routes.promptsKeyArtGta,
    num: "11",
    kind: "Prompts",
    title: "Prompts key art Rockstar GTA VI",
    text:
      "Quatre prompts prêts à copier pour GPT Image 2.6, puis un composeur : sujet, cadrage et format changent sans casser le style.",
    more: "Composer mon prompt",
  },
];

function Carte({ entree }: { entree: Entree }) {
  return (
    <Link href={entree.href} className={styles.card}>
      {entree.cover ? (
        <span className={styles.cover}>
          <img
            src={`/assets/img/covers/${entree.cover}-800.webp`}
            srcSet={`/assets/img/covers/${entree.cover}-480.webp 480w, /assets/img/covers/${entree.cover}-800.webp 800w, /assets/img/covers/${entree.cover}-1200.webp 1200w`}
            sizes="(max-width: 640px) 92vw, (max-width: 980px) 46vw, 30vw"
            alt={entree.alt}
            width={1200}
            height={896}
            loading="lazy"
            decoding="async"
          />
        </span>
      ) : (
        // Pas de photo de couverture : une tuile typographique tient le rôle
        // sans jamais afficher d'image cassée.
        <span className={`${styles.cover} ${styles.coverType}`} aria-hidden="true">
          <span className={styles.coverKicker}>Prompt</span>
          <span className={styles.coverWord}>Key art</span>
          <span className={styles.coverSub}>Série · 10 scènes</span>
        </span>
      )}
      <span className={styles.body}>
        <span className={styles.cardHead}>
          <span className={styles.num}>{entree.num}</span>
          <span className={styles.kind}>{entree.kind}</span>
        </span>
        <h3 className={styles.cardTitle}>{entree.title}</h3>
        <p className={styles.cardText}>{entree.text}</p>
        <span className={styles.cta}>
          {entree.more} <span aria-hidden="true">↗</span>
        </span>
      </span>
    </Link>
  );
}

export function RessourcesHub() {
  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1>
              Neuf outils gratuits
              <br />
              pour <span style={{ color: "var(--accent)" }}>cadrer</span> votre projet
            </h1>
            <p className="intro">
              Ici, pas d&apos;articles de blog. Des guides de prix, des calculateurs de budget dont
              un calculateur par type de site, un test de logo, un générateur de brief, un modèle
              de cahier des charges et une série de prompts. Vous en sortez avec un budget situé et un document prêt à
              envoyer, avant même de demander un devis.
            </p>
          </div>
          <div className={styles.sousHead}>
            <p className={styles.pourQui}>
              Pour un dirigeant de TPE, un artisan ou une association qui doit lancer ou refaire
              son logo, son site ou son identité, et qui veut savoir où il met les pieds avant
              de signer.
            </p>
            <p className={styles.meta}>
              <span>11 pages</span>
              <span>Gratuit</span>
              <span>Sans inscription ni e-mail</span>
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="sec-head rv">
            <div className="sec-num">En bref</div>
            <div>
              <h2>{pageAeo.question}</h2>
              <p>{pageAeo.answer}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={styles.bloc}>
            <div className={styles.blocHead}>
              <h2 className={styles.blocTitle}>Situer le budget</h2>
              <p className={styles.blocText}>
                Quatre pages pour savoir ce que coûte réellement ce que vous voulez faire, et
                pourquoi les prix affichés ailleurs ne veulent pas dire grand-chose.
              </p>
            </div>
            <div className={styles.grid}>
              {BUDGET.map((entree) => (
                <Carte key={entree.href} entree={entree} />
              ))}
            </div>
          </div>

          <div className={styles.bloc}>
            <div className={styles.blocHead}>
              <h2 className={styles.blocTitle}>Préparer et vérifier</h2>
              <p className={styles.blocText}>
                Trois pages pour tester ce que vous avez déjà et écrire ce que vous voulez,
                avec des documents que vous pouvez envoyer tels quels. La quatrième montre, prompt en
                main, comment tenir un style sur une série d’images.
              </p>
            </div>
            <div className={styles.grid}>
              {PREPARER.map((entree) => (
                <Carte key={entree.href} entree={entree} />
              ))}
            </div>
          </div>

          <div className={styles.bloc}>
            <div className={styles.blocHead}>
              <h2 className={styles.blocTitle}>Comprendre ce qui vient</h2>
              <p className={styles.blocText}>
                Les outils servent à décider maintenant. Cette analyse sert à décider pour les
                deux prochaines années : ce qui change vraiment dans un site, et ce qui n'est
                qu'une mode.
              </p>
            </div>
            <Link href={routes.guideTendances2027} className={styles.wide}>
              <span className={styles.wideMedia}>
                <img
                  src="/assets/img/guides/tendances-2027-ouverture.webp"
                  alt="Visuel de couverture du guide : grand titre 2027 et maquette de navigateur illustrant une identité de marque."
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className={styles.wideBody}>
                <span className={styles.cardHead}>
                  <span className={styles.kind}>Analyse</span>
                  <span className={styles.num}>1 800 mots</span>
                </span>
                <h3 className={styles.wideTitle}>Tendances web design 2027</h3>
                <p className={styles.cardText}>
                  Quatre tendances passées au filtre du réel : ce qui change pour un site de PME,
                  de commerce ou d'indépendant, et ce qui ne tiendra pas deux ans.
                </p>
                <span className={styles.cta}>
                  Lire l&apos;analyse <span aria-hidden="true">↗</span>
                </span>
              </span>
            </Link>
            <p className={styles.blocText}>
              Le logo est traité à part, parce qu&apos;une refonte de site et une refonte de logo
              ne se décident pas ensemble :{" "}
              <Link href={routes.guideTendancesLogo2027}>
                tendance logo 2027, six directions et six refontes décryptées
              </Link>
              .
            </p>
          </div>

          <p className={styles.note}>
            Ces pages complètent les services du studio : elles servent à savoir où vous mettez
            les pieds avant de parler budget. Aucune ne demande votre e-mail, aucune ne renvoie
            vers un formulaire pour obtenir un chiffre. Si votre cas ne rentre dans aucune
            fourchette, écrivez-moi, le devis se construit sur votre périmètre.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <div className="wrap">
          <div className="bandcta bandcta--dark cta-glow">
            <div className="glow" aria-hidden="true" />
            <p>Un projet, une question de budget ?</p>
            <Link className="btn-fill btn-fill--light" href={routes.contact}>
              Parler de votre projet <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
