import Link from "next/link";
import { SERIE_IA } from "@/components/pages/IaSerie";
import { routes } from "@/lib/routes";
import styles from "./RessourcesHub.module.css";
import vtc from "./GuidesHub.module.css";

export const pageMeta = {
  title: "Tous les guides : prix, choix, tendances",
  description:
    "Tous les guides du studio : prix d'un logo, d'un site, d'une identité ou d'une charte, tarif d'un graphiste, agence ou freelance, comparatifs IA, tendances 2027 et guide VTC.",
};

type Entree = {
  href: string;
  num: string;
  kind: string;
  title: string;
  text: string;
  more: string;
  cover: string;
  alt: string;
};

/** Guides pour situer un budget et choisir à qui le confier. */
const DECIDER: Entree[] = [
  {
    href: routes.guidePrixLogo,
    num: "01",
    kind: "Guide",
    title: "Prix d'un logo professionnel en 2026",
    text:
      "Quatre paliers de prix, le temps de travail réel derrière chaque niveau, et ce qui manque dans un devis à 200 €.",
    more: "Lire le guide",
    cover: "creer-un-logo",
    alt: "Graphiste dessinant un logo sur une tablette, devant un écran de création vectorielle.",
  },
  {
    href: routes.guidePrixSite,
    num: "02",
    kind: "Guide",
    title: "Prix d'un site vitrine en 2026",
    text:
      "Les fourchettes du marché, les coûts récurrents que personne n'annonce et le prix réel d'un site vitrine.",
    more: "Lire le guide",
    cover: "site-internet",
    alt: "Ordinateur portable ouvert sur la page d'accueil d'un site, sur un bureau clair.",
  },
  {
    href: routes.guideTarifGraphiste,
    num: "09",
    kind: "Guide",
    title: "Tarif d'un graphiste freelance en 2026",
    text:
      "Taux horaire, prix par livrable et temps réel derrière chaque forfait : logo, flyer, affiche, menu, posts réseaux.",
    more: "Lire le guide",
    cover: "creer-un-logo",
    alt: "Graphiste dessinant un logo sur une tablette, devant un écran de création vectorielle.",
  },
  {
    href: routes.guidePrixRefonte,
    num: "08",
    kind: "Guide",
    title: "Combien coûte une refonte de site ?",
    text:
      "Rafraîchissement, refonte partielle ou complète : les paliers, la migration, les redirections 301 et le détail d'un devis.",
    more: "Lire le guide",
    cover: "site-internet",
    alt: "Ordinateur portable ouvert sur la page d'accueil d'un site, sur un bureau clair.",
  },
  {
    href: routes.guideAgenceFreelance,
    num: "03",
    kind: "Décision",
    title: "Agence ou freelance, comment choisir",
    text:
      "Ce qui change vraiment entre les deux, les signaux qui doivent alerter, et la question à poser avant de signer.",
    more: "Lire le guide",
    cover: "freelance-ou-agence",
    alt: "Équipe de designers travaillant ensemble autour d'une table blanche dans un studio lumineux.",
  },
  {
    href: routes.guideLogoOptions,
    num: "06",
    kind: "Décision",
    title: "Logo : plateforme, freelance ou studio ?",
    text:
      "Ce que chaque option livre vraiment, les six fichiers à exiger et le moment où il faut changer de format.",
    more: "Lire le guide",
    cover: "creer-un-logo",
    alt: "Comparaison de déclinaisons de logo sur un écran de création vectorielle.",
  },
  {
    href: routes.guidePrixIdentite,
    num: "04",
    kind: "Guide",
    title: "Combien coûte une identité visuelle ?",
    text:
      "Du logo au système complet : fourchettes du marché, livrables réels et temps de travail derrière chaque niveau.",
    more: "Lire le guide",
    cover: "identite-visuelle",
    alt: "Planche de recherche d'identité visuelle : palette, typographies et déclinaisons de logo.",
  },
  {
    href: routes.guidePrixCharte,
    num: "05",
    kind: "Guide",
    title: "Combien coûte une charte graphique ?",
    text:
      "Le document de règles, de la mini-charte au brand book : ce qu'il contient vraiment et ce qu'il coûte.",
    more: "Lire le guide",
    cover: "creer-un-logo",
    alt: "Charte graphique ouverte sur un bureau : palette, typographies et règles d'usage.",
  },
  {
    href: routes.guideQuelleIA,
    num: "07",
    kind: "Choix",
    title: "Quelle IA choisir, et pour quoi faire",
    text:
      "GPT, Claude, Gemini, Grok, Perplexity : les usages où chacun gagne, les prix réels, la différence entre une IA et un agent.",
    more: "Lire le guide",
    cover: "ia",
    alt: "Couverture du guide : quatre cartes GPT, Claude, Gemini et Grok sur fond clair.",
  },
];

type Veille = {
  href: string;
  img: string;
  alt: string;
  kind: string;
  num: string;
  title: string;
  text: string;
};

/** Les deux analyses de veille : site et logo, volontairement séparés. */
const VEILLE: Veille[] = [
  {
    href: routes.guideTendances2027,
    img: "/assets/img/guides/tendances-2027-ouverture.webp",
    alt: "Visuel de couverture du guide : grand titre 2027 et maquette de navigateur illustrant une identité de marque.",
    kind: "Analyse · site",
    num: "4 100 mots",
    title: "Tendances web design 2027",
    text:
      "Typographies, couleurs, mise en page, motion : ce qui change pour un site de PME, de commerce ou d'indépendant, et ce qui ne tiendra pas deux ans.",
  },
  {
    href: routes.guideTendancesLogo2027,
    img: "/assets/img/covers/tendance-logo-2027-1200.webp",
    alt: "Couverture du guide tendance logo 2027 : grand titre 2027 et six vignettes de refontes récentes.",
    kind: "Analyse · logo",
    num: "2 450 mots",
    title: "Tendance logo 2027",
    text:
      "Six directions passées au filtre du réel, six refontes décryptées (KFC, Pfizer, Calendly, Xerox, Apple Music, Lacoste) et ce qui date déjà.",
  },
];

function Wide({ entree }: { entree: Veille }) {
  return (
    <Link href={entree.href} className={styles.wide}>
      <span className={styles.wideMedia}>
        <img
          src={entree.img}
          alt={entree.alt}
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className={styles.wideBody}>
        <span className={styles.cardHead}>
          <span className={styles.kind}>{entree.kind}</span>
          <span className={styles.num}>{entree.num}</span>
        </span>
        <h3 className={styles.wideTitle}>{entree.title}</h3>
        <p className={styles.cardText}>{entree.text}</p>
        <span className={styles.cta}>
          Lire l&apos;analyse <span aria-hidden="true">↗</span>
        </span>
      </span>
    </Link>
  );
}

type Outil = {
  href: string;
  num: string;
  title: string;
  text: string;
  cover: string;
  alt: string;
};

/** Les outils gratuits, tous hébergés sur /ressources. */
const OUTILS: Outil[] = [
  {
    href: routes.calculateurBudgetIdentite,
    num: "01",
    title: "Calculateur de budget identité",
    text: "Le prix d'une identité selon votre périmètre, sans laisser d'e-mail.",
    cover: "outil-budget",
    alt: "Couverture de l'outil : trois lignes de tarifs d'identité, identité complète mise en avant.",
  },
  {
    href: routes.generateurBriefIdentite,
    num: "02",
    title: "Générateur de brief",
    text: "Le questionnaire à remplir avant de consulter un designer.",
    cover: "outil-brief",
    alt: "Couverture de l'outil : liste de questions à cocher, les deux premières cochées.",
  },
  {
    href: routes.modeleCahierDesCharges,
    num: "03",
    title: "Modèle de cahier des charges",
    text: "Le document à envoyer pour obtenir des devis comparables.",
    cover: "outil-cahier",
    alt: "Couverture de l'outil : deux colonnes périmètre et livrables d'un cahier des charges.",
  },
  {
    href: routes.testerSonLogo,
    num: "04",
    title: "Test de lisibilité du logo",
    text: "Ce que votre logo devient à 48 px, en favicon et en tampon.",
    cover: "outil-logo",
    alt: "Couverture de l'outil : un même disque vu à 240, 96, 48 et 16 pixels.",
  },
  {
    href: routes.testContraste,
    num: "05",
    title: "Test de contraste",
    text: "Vérifier qu'un texte reste lisible sur sa couleur de fond.",
    cover: "outil-contraste",
    alt: "Couverture de l'outil : quatre cases de contraste avec leur ratio WCAG.",
  },
  {
    href: routes.promptsKeyArtGta,
    num: "06",
    title: "Prompts key art",
    text: "Une méthode de direction d'image assistée par IA, testée en projet.",
    cover: "outil-keyart",
    alt: "Couverture de l'outil : bloc de prompt et trois cadres d'image.",
  },
  {
    href: routes.calculateurBudgetSite,
    num: "07",
    title: "Calculateur de budget site",
    text: "Le prix d'un site vitrine, d'une boutique ou d'une refonte, options comprises.",
    cover: "outil-budget-site",
    alt: "Couverture de l'outil : trois lignes de tarifs de site, du site vitrine à la boutique.",
  },
];

function Carte({ entree }: { entree: Entree }) {
  const base = `/assets/img/covers/${entree.cover}`;
  return (
    <Link href={entree.href} className={styles.card}>
      <span className={styles.cover}>
        <img
          src={`${base}-800.webp`}
          srcSet={`${base}-480.webp 480w, ${base}-800.webp 800w, ${base}-1200.webp 1200w`}
          sizes="(max-width: 640px) 92vw, (max-width: 980px) 46vw, 30vw"
          alt={entree.alt}
          width={1200}
          height={896}
          loading="lazy"
          decoding="async"
        />
      </span>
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

export function GuidesHub() {
  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1>
              Décider avant
              <br />
              de <span style={{ color: "var(--accent)" }}>signer</span>
            </h1>
            <p className="intro">
              Dix-sept guides écrits à partir de projets réels : ce que coûtent un logo, une
              identité, une charte ou un site, comment choisir entre une agence et un
              indépendant, à qui confier le dessin du logo, et ce qui va vraiment changer dans
              le web et le logo d&apos;ici 2027. Pas de promesse, des chiffres et du temps de
              travail.
            </p>
          </div>
          <div className={styles.sousHead}>
            <p className={styles.pourQui}>
              Pour un dirigeant de TPE, un artisan ou une association qui doit engager un budget
              et veut comprendre ce qu&apos;il achète avant de demander un devis.
            </p>
            <p className={styles.meta}>
              <span>17 guides</span>
              <span>7 outils</span>
              <span>Gratuit</span>
              <span>Sans inscription</span>
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className={vtc.enBref}>
            <h2 className={vtc.enBrefTitle}>Quel budget prévoir pour un logo ou un site ?</h2>
            <p className={vtc.enBrefText}>
              Un logo seul démarre à 800 € et une identité visuelle complète coûte 2 200 €. Pour
              un site, comptez 2 000 € pour un site statique sur mesure de cinq à sept pages et
              2 750 € pour un site vitrine WordPress de cinq à dix pages. Ce sont des prix de
              départ hors taxes, avant devis : le périmètre, les déclinaisons et les délais font
              varier la facture. Les guides ci-dessous donnent le temps de travail derrière
              chaque fourchette et les questions à poser avant de signer.
            </p>
          </div>

          <div className={styles.bloc}>
            <div className={styles.blocHead}>
              <h2 className={styles.blocTitle}>Situer le budget</h2>
              <p className={styles.blocText}>
                Six guides de prix, deux grilles de lecture pour choisir (le prestataire, les
                outils IA), avec le temps de travail réel derrière chaque fourchette.
              </p>
            </div>
            <div className={styles.grid}>
              {DECIDER.map((entree) => (
                <Carte key={entree.href} entree={entree} />
              ))}
            </div>
          </div>

          <div className={styles.bloc}>
            <div className={styles.blocHead}>
              <h2 className={styles.blocTitle}>Comprendre ce qui vient</h2>
              <p className={styles.blocText}>
                Les guides servent à décider maintenant. Ces deux analyses servent à décider
                pour les deux prochaines années : ce qui change vraiment dans un site, ce qui
                change dans un logo, et ce qui n&apos;est qu&apos;une mode. Les deux sujets sont
                séparés à dessein, une refonte de site et une refonte de logo ne se décident
                pas ensemble.
              </p>
            </div>
            <div className={vtc.veilleList}>
              {VEILLE.map((entree) => (
                <Wide key={entree.href} entree={entree} />
              ))}
            </div>
          </div>

          <div className={styles.bloc}>
            <div className={styles.blocHead}>
              <h2 className={styles.blocTitle}>Comprendre l&apos;IA</h2>
              <p className={styles.blocText}>
                Six pages écrites pour servir, pas pour vendre : la mécanique d&apos;un modèle,
                la différence entre une IA et un agent, les usages qui rapportent en TPE, la
                prise en main des trois assistants et un glossaire de quarante termes.
              </p>
            </div>
            <div className={styles.grid}>
              {SERIE_IA.map((item, i) => (
                <Carte
                  key={item.href}
                  entree={{
                    href: item.href,
                    num: String(i + 1).padStart(2, "0"),
                    kind: "Guide IA",
                    title: item.titre,
                    text: item.resume,
                    more: "Lire le guide",
                    cover: item.cover,
                    alt: item.alt,
                  }}
                />
              ))}
            </div>
          </div>

          <div className={styles.bloc}>
            <div className={styles.blocHead}>
              <h2 className={styles.blocTitle}>Les outils gratuits</h2>
              <p className={styles.blocText}>
                Sept outils pour avancer seul : chiffrer, cadrer, tester. Aucun ne demande
                d&apos;adresse e-mail, aucun ne mène à un formulaire.
              </p>
            </div>
            <div className={styles.grid}>
              {OUTILS.map((outil) => (
                <Carte
                  key={outil.href}
                  entree={{
                    href: outil.href,
                    num: outil.num,
                    kind: "Outil gratuit",
                    title: outil.title,
                    text: outil.text,
                    more: "Ouvrir l'outil",
                    cover: outil.cover,
                    alt: outil.alt,
                  }}
                />
              ))}
            </div>
          </div>

          <div className={vtc.vtc}>
            <span className={vtc.vtcMedia}>
              <img
                src="/assets/vtc/chauffeur-mercedes-900.webp"
                alt="Chauffeur VTC en costume devant sa berline, photo d'ouverture du guide."
                width={900}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </span>
            <div className={vtc.vtcBody}>
              <p className={vtc.vtcKick}>Hors design · chauffeurs VTC</p>
              <h2 className={vtc.vtcTitle}>
                Réussir l&apos;examen VTC 2027, seul
              </h2>
              <p className={vtc.vtcText}>
                Les 7 épreuves décryptées, les 3 seuils, un plan de 45 jours et 7 fiches mémo
                gratuites. Pour les chauffeurs déjà en activité, un pack site et flyer
                clé en main : 490 € de mise en service, puis 39 €/mois.
              </p>
              <ul className={vtc.vtcPoints}>
                <li>85 pages</li>
                <li>7 fiches offertes</li>
                <li>Plan 45 jours</li>
              </ul>
              <div className={vtc.vtcFoot}>
                <Link href={routes.vtc} className={vtc.vtcCta}>
                  Ouvrir le guide VTC <span aria-hidden="true">↗</span>
                </Link>
                <span className={vtc.vtcPrice}>
                  Guide <b>19,90 €</b> · pack site <b>490 € + 39 €/mois</b>
                </span>
              </div>
            </div>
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
