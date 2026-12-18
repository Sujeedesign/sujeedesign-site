/**
 * Page /ressources/calculateur-budget-site-web.
 *
 * Le contenu éditorial (intro, paliers, options, coûts récurrents, délais,
 * devis, FAQ) est rendu par le serveur : le HTML initial contient les textes,
 * les tableaux et la FAQ. `BudgetSiteCalculator` n'ajoute que le calcul.
 *
 * Les prix viennent du CRM (prestations « Digital & web », 11 décembre 2026)
 * et du guide `/guides/prix-site-internet`. Un chiffre qui n'existe pas dans
 * l'un des deux ne doit pas apparaître ici.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { BudgetSiteCalculator } from "@/components/BudgetSiteCalculator";
import { PROJETS, OPTIONS_SITE, formatRange } from "@/lib/budget-site";
import { routes, serviceHref } from "@/lib/routes";
import styles from "./CalculateurBudget.module.css";
import { CoverFigure } from "./CoverFigure";
import { ToolStage } from "../ToolStage";

export const pageMeta = {
  title: "Calculateur de budget site web",
  description:
    "Estimez en trente secondes le budget d'un site vitrine, d'une boutique ou d'une refonte. Fourchettes réelles, options chiffrées, sans laisser d'e-mail.",
};

/** Réponse courte du bloc « En bref », reprise en première entrée du `FAQPage`. */
export const aeo = {
  question: "Combien coûte un site web professionnel ?",
  answer:
    "Sur ce site, une landing page se situe entre 1 000 et 1 500 €, un site vitrine statique entre 1 500 et 2 500 €, un site WordPress entre 2 000 et 3 500 € et une boutique Shopify entre 3 000 et 5 000 €, hors taxes. Ces fourchettes viennent du temps de travail facturé 500 € la journée : deux à trois jours pour une page, cinq à sept pour une vitrine, six à dix pour une boutique. L'hébergement, le nom de domaine et les abonnements restent à votre nom et ne sont pas compris.",
};

export const faqItems = [
  {
    question: "Pourquoi une fourchette et pas un prix fixe ?",
    answer:
      "Parce qu'un prix fixe annoncé avant de connaître votre secteur, vos contenus et vos délais est faux. La fourchette situe le budget, le devis le précise après un échange.",
  },
  {
    question: "Les textes et les photos sont-ils compris ?",
    answer:
      "Non, sauf mention contraire au devis. Vous fournissez les contenus, ou nous les produisons et ils deviennent une ligne du devis : rédaction, shooting photo, retouche.",
  },
  {
    question: "Le référencement est-il inclus ?",
    answer:
      "Les bases techniques le sont : structure des titres, balises, vitesse, plan du site, données structurées, adresses propres. Le travail éditorial et le suivi de position sont une prestation séparée.",
  },
  {
    question: "Combien de temps prend un site ?",
    answer:
      "Une à deux semaines pour une landing page, trois à six semaines pour un site vitrine, six à douze semaines pour une boutique. Le délai dépend surtout de la date de vos retours et de l'arrivée des contenus.",
  },
  {
    question: "Qui possède le site à la fin ?",
    answer:
      "Vous. Le nom de domaine, l'hébergement et les comptes sont ouverts à votre nom, et le code vous est remis. Un site dont vous ne détenez pas les accès n'est pas votre site.",
  },
  {
    question: "Que se passe-t-il après la mise en ligne ?",
    answer:
      "Un site vitrine se maintient autour de 40 à 100 € par mois tout compris : hébergement, nom de domaine, sauvegardes, mises à jour. Les interventions ponctuelles sont facturées 62,50 € de l'heure.",
  },
  {
    question: "Un site à 800 € peut-il suffire ?",
    answer:
      "Pour exister et tester une activité, oui. Il manque alors l'arborescence pensée pour vos clients, la vitesse, les bases du référencement et la recette sur mobile. Ce sont exactement les postes qui font revenir des visiteurs.",
  },
  {
    question: "Puis-je commencer petit et compléter plus tard ?",
    answer:
      "Oui, et c'est fréquent. Sachez simplement qu'une refonte reprend le travail précédent : compléter dans six mois coûte souvent plus cher que d'intégrer l'option tout de suite.",
  },
];

const RECURRENT = [
  { poste: "Nom de domaine", prix: "5 à 50 € / an", note: "À votre nom, jamais à celui du prestataire." },
  { poste: "Hébergement", prix: "5 à 30 € / mois", note: "En dessous de 5 €, la vitesse et les sauvegardes se paient ailleurs." },
  { poste: "Certificat HTTPS", prix: "0 à 100 € / an", note: "Souvent inclus dans l'hébergement, à vérifier au renouvellement." },
  { poste: "Maintenance", prix: "30 à 70 € / mois", note: "Mises à jour, sauvegardes, surveillance. Indispensable sur WordPress." },
  { poste: "Sauvegardes externes", prix: "0 à 15 € / mois", note: "Une sauvegarde sur le même serveur ne protège de rien." },
  { poste: "Licences et extensions", prix: "0 à 300 € / an", note: "Thème premium, réservation, outil d'emailing." },
];

const NE_COMPTE_PAS = [
  {
    titre: "Les textes",
    texte:
      "Ils arrivent prêts ou ils se produisent. Un site livré avec des textes provisoires reste un site provisoire, et la rédaction change le prix du projet.",
  },
  {
    titre: "Les photos",
    texte:
      "Un shooting sur place se chiffre à 250 € la demi-journée, 500 € la journée. Les images de banque coûtent moins cher, mais elles ressemblent à celles du voisin.",
  },
  {
    titre: "Les abonnements",
    texte:
      "Hébergement, domaine, thème premium, extension de réservation, outil d'emailing : ce sont des coûts récurrents, pris à votre nom, et ils ne s'arrêtent pas à la livraison.",
  },
  {
    titre: "Le référencement éditorial",
    texte:
      "La technique est dans le prix. Produire des pages qui répondent à de vraies recherches, puis suivre leurs positions, est un travail continu qui se facture à la journée ou au mois.",
  },
];

const DELAIS = [
  { projet: "Landing page", delai: "1 à 2 semaines", depend: "Les textes de la page et une décision rapide sur l'offre." },
  { projet: "Site vitrine statique", delai: "3 à 5 semaines", depend: "Le nombre de modèles de pages à dessiner." },
  { projet: "Site WordPress", delai: "3 à 6 semaines", depend: "Les contenus, la formation et les extensions." },
  { projet: "Boutique Shopify", delai: "6 à 12 semaines", depend: "Le catalogue, les fiches produits et les moyens de paiement." },
  { projet: "Refonte", delai: "4 à 10 semaines", depend: "L'audit de l'existant et le plan de redirections." },
];

const SOMMAIRE = [
  { href: "#principe", label: "Ce que calcule l'outil" },
  { href: "#paliers", label: "Les cinq points de départ" },
  { href: "#options", label: "Les options" },
  { href: "#recurrent", label: "Les coûts récurrents" },
  { href: "#absences", label: "Ce qui n'est pas compté" },
  { href: "#delais", label: "Les délais" },
  { href: "#devis", label: "Ce qu'un devis doit dire" },
  { href: "#faq", label: "Questions" },
];

export function CalculateurBudgetSite() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Combien coûte
              <br />
              un <span className={styles.accent}>site web</span> ?
            </h1>
            <p className="intro">
              Le prix d&apos;un site dépend de ce qu&apos;on lui demande, pas du nombre de pages.
              Cet outil additionne un point de départ et les options que vous cochez, à partir des
              tarifs réels du studio. Ce n&apos;est pas un devis, c&apos;est un ordre de grandeur
              pour savoir où vous mettez les pieds, et pour lire un devis sans se faire raconter
              d&apos;histoires.
            </p>
          </div>
        </div>
      </header>

      <ToolStage
        id="calculateur"
        title="Le calculateur de budget site"
        lead="Choisissez un point de départ, ajoutez les options : la fourchette se recalcule à chaque clic. Aucune donnée n'est envoyée, tout se passe dans votre navigateur."
      >
        <BudgetSiteCalculator />
      </ToolStage>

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
                {SOMMAIRE.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="prose">
                <CoverFigure
                  slug="site-internet"
                  alt="Ordinateur portable ouvert sur la page d'accueil d'un site, sur un bureau clair."
                  caption="Un site se juge sur mobile, sur ce qu'il permet de faire, et sur ce qu'il coûte chaque mois une fois en ligne."
                />

                <h2 id="principe">Ce que calcule cet outil</h2>
                <p>
                  Trois minutes suffisent pour comprendre l&apos;essentiel : un site de cinq pages
                  conçu de zéro coûte plus cher qu&apos;un site de vingt pages rempli à partir
                  d&apos;un thème. Ce qui se paie, ce n&apos;est pas la quantité de pages, c&apos;est
                  le nombre de modèles de pages à dessiner, les fonctionnalités à développer et les
                  cas limites à tester.
                </p>
                <p>
                  L&apos;outil prend un point de départ, y ajoute les options cochées, et affiche une
                  fourchette hors taxes. Chaque palier correspond à un forfait réel du studio, chaque
                  option à un tarif du catalogue. Le devis, lui, se construit après un échange, parce
                  que le prix dépend aussi de votre secteur, de la date de vos retours et de qui
                  fournit les textes et les photos.
                </p>
                <p>
                  Un mot sur la méthode : les bornes basses s&apos;additionnent entre elles, les
                  bornes hautes aussi. Si vous recomptez à la main, vous retrouvez exactement le
                  total affiché. Rien n&apos;est arrondi en silence, et aucune remise cachée ne
                  rééquilibre le résultat.
                </p>
                <p>
                  Cette page additionne un point de départ et des options. Pour choisir plutôt un
                  type de projet et une formule (vitrine WordPress, boutique Shopify, sur mesure ou
                  refonte), le{" "}
                  <Link href={routes.calculateurSiteInternet}>prix d&apos;un site par type</Link>{" "}
                  affiche le prix de départ, le délai et le périmètre de chaque formule.
                </p>

                <h2 id="paliers">Les cinq points de départ</h2>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Paliers du studio et fourchettes de marché, hors taxes, décembre 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Point de départ</th>
                        <th scope="col" className={styles.price}>Fourchette</th>
                        <th scope="col">Ce qui est inclus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PROJETS.map((projet) => (
                        <tr key={projet.id}>
                          <th scope="row">{projet.shortLabel}</th>
                          <td data-label="Fourchette" className={styles.price}>
                            {formatRange(projet.range)}
                          </td>
                          <td data-label="Ce qui est inclus">{projet.includes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  La boutique démarre plus haut, et ce n&apos;est pas une question de mode : un
                  catalogue, des moyens de paiement, des frais de port et une gestion de commandes
                  demandent des réglages qui n&apos;existent pas sur un site vitrine. Une refonte
                  n&apos;est pas un forfait mais du temps : six à douze journées, à 500 € la
                  journée, parce qu&apos;il faut d&apos;abord comprendre ce qui existe avant de le
                  remplacer.
                </p>

                <h2 id="options">Les options</h2>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Options chiffrées, à ajouter au point de départ retenu, hors taxes.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Option</th>
                        <th scope="col" className={styles.price}>Fourchette</th>
                      </tr>
                    </thead>
                    <tbody>
                      {OPTIONS_SITE.map((option) => (
                        <tr key={option.id}>
                          <th scope="row">{option.label}</th>
                          <td data-label="Fourchette" className={styles.price}>
                            {formatRange(option.range)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Les options restent chiffrées séparément : vous pouvez en retirer une sans
                  renégocier l&apos;ensemble. C&apos;est aussi une façon de lire un devis honnête.
                  Si un prestataire annonce « site + charte » en un seul chiffre rond, demandez le
                  détail des deux postes.
                </p>

                <h2 id="recurrent">Les coûts récurrents, la ligne oubliée</h2>
                <p>
                  Le prix de création ne dit rien du coût de possession. Un site coûte quelque chose
                  chaque mois, même quand personne n&apos;y touche : le domaine se renouvelle,
                  l&apos;hébergement tourne, les mises à jour s&apos;enchaînent.
                </p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Coûts récurrents d&apos;un site vitrine, hors taxes, 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Poste</th>
                        <th scope="col" className={styles.price}>Ordre de prix</th>
                        <th scope="col">À vérifier</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECURRENT.map((ligne) => (
                        <tr key={ligne.poste}>
                          <th scope="row">{ligne.poste}</th>
                          <td data-label="Ordre de prix" className={styles.price}>{ligne.prix}</td>
                          <td data-label="À vérifier">{ligne.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={styles.note}>
                  Un site vitrine correct se maintient donc autour de 40 à 100 € par mois, tout
                  compris. Comparez ce chiffre aux offres à 16 € par mois des constructeurs en
                  ligne : elles incluent l&apos;outil, pas le travail.
                </p>

                <h2 id="absences">Ce que le calculateur ne compte pas</h2>
                <p>
                  Autant le dire franchement : cet outil ne chiffre pas tout. Quatre postes
                  reviennent dans presque tous les projets et restent hors du calcul, parce
                  qu&apos;ils dépendent de vous.
                </p>
                {NE_COMPTE_PAS.map((item) => (
                  <p key={item.titre}>
                    <strong>{item.titre}.</strong> {item.texte}
                  </p>
                ))}
                <p>
                  Un devis sérieux les nomme un par un, même quand il ne les facture pas. Un devis
                  qui les passe sous silence les fera réapparaître en cours de route, au pire
                  moment.
                </p>

                <h2 id="delais">Les délais</h2>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Durées observées sur les projets du studio, du cadrage à la mise en ligne.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Projet</th>
                        <th scope="col" className={styles.price}>Délai</th>
                        <th scope="col">Ce qui décide vraiment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DELAIS.map((ligne) => (
                        <tr key={ligne.projet}>
                          <th scope="row">{ligne.projet}</th>
                          <td data-label="Délai" className={styles.price}>{ligne.delai}</td>
                          <td data-label="Ce qui décide">{ligne.depend}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Le facteur qui fait déraper un projet n&apos;est presque jamais le développement :
                  c&apos;est l&apos;arrivée des contenus et la date des retours. Un site prêt à
                  recevoir ses textes avance. Un site qui attend une photo de l&apos;équipe depuis
                  trois semaines ne coûte pas plus cher, il sort plus tard.
                </p>

                <h2 id="devis">Ce qu&apos;un devis doit dire</h2>
                <p>
                  Trois choses, et vous pouvez les exiger de n&apos;importe quel prestataire. Le
                  périmètre : combien de modèles de pages, quelles fonctionnalités, quels
                  contenus fournis par qui. Les allers-retours : combien sont inclus, et ce qui se
                  passe au-delà. La propriété : à quel nom sont le domaine, l&apos;hébergement et le
                  code.
                </p>
                <p>
                  Si ces trois points sont écrits, la comparaison entre deux devis devient possible.
                  Sinon, vous comparez deux promesses. Le{" "}
                  <Link href={routes.modeleCahierDesCharges}>
                    modèle de cahier des charges
                  </Link>{" "}
                  reprend ces rubriques et se remplit en vingt minutes : c&apos;est le document à
                  envoyer pour recevoir des propositions comparables.
                </p>
                <p>
                  Le détail des paliers du marché, les prix moyens constatés et le temps de travail
                  étape par étape sont dans le guide{" "}
                  <Link href={routes.guidePrixSite}>combien coûte un site internet</Link>. Et si
                  votre projet comprend aussi le logo et la charte, le{" "}
                  <Link href={routes.calculateurBudgetIdentite}>calculateur d&apos;identité</Link>{" "}
                  chiffre cette partie, poste par poste.
                </p>
                <p>
                  Pour le choix de la technologie, trois pages détaillent ce qui est inclus :
                  <Link href={routes.landingWordpress}> site WordPress</Link>,{" "}
                  <Link href={routes.landingShopify}> boutique Shopify</Link> et{" "}
                  <Link href={routes.landingSurMesure}> site sur mesure</Link>.
                </p>

                <p className={styles.note}>
                  Une fourchette ne remplace pas un devis, mais elle évite deux erreurs : croire
                  qu&apos;un site sérieux coûte 500 €, et payer 8 000 € un site de cinq pages parce
                  qu&apos;on n&apos;avait aucun repère.{" "}
                  <Link href={routes.contact}>Envoyez le périmètre</Link> : la réponse arrive sous
                  24 heures ouvrées, avec un devis ou des questions de cadrage.
                </p>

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
              <p>Une fourchette, puis un devis.</p>
              <p className={styles.ctaText}>
                Le calcul situe le budget, le devis se construit sur votre périmètre.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Parler de votre site <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={serviceHref("site-ecommerce")}>
                Voir l&apos;offre site WordPress
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
