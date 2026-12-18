/**
 * Page /ressources/calculateur-site-internet (P6).
 *
 * Le contenu éditorial (types de site, formules, facteurs de prix, délais,
 * devis, FAQ) est rendu par le serveur. `SiteTypeCalculator` n'ajoute que la
 * sélection type + formule.
 *
 * Les prix viennent des trois landings (`lib/content/landings.ts`, publiés le
 * 1er décembre 2026) et du guide `/guides/prix-refonte-site` (16 décembre
 * 2026). Aucun montant n'est inventé ici.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { SiteTypeCalculator } from "@/components/SiteTypeCalculator";
import { TYPES_SITE } from "@/lib/site-types";
import { routes, serviceHref } from "@/lib/routes";
import styles from "./CalculateurBudget.module.css";
import { CoverFigure } from "./CoverFigure";
import { ToolStage } from "../ToolStage";

export const pageMeta = {
  title: "Prix d'un site internet : le calculateur",
  description:
    "Site vitrine WordPress, boutique Shopify, site sur mesure ou refonte : choisissez un type et une formule, le prix de départ s'affiche. Sans e-mail ni inscription.",
};

/** Réponse courte du bloc « En bref », reprise en première entrée du `FAQPage`. */
export const aeo = {
  question: "Quel est le prix d'un site internet par type de site ?",
  answer:
    "Un site vitrine WordPress démarre à 2 750 € HT, une boutique Shopify à 2 400 € HT, un site sur mesure à 4 500 € HT et une refonte de site existant entre 1 000 et 1 500 € pour un rafraîchissement. Chaque type monte ensuite par niveaux : une vitrine étendue avec blog et deux langues se situe à 4 500 €, une boutique sur mesure à 6 500 €. L'hébergement, le domaine et les abonnements restent à votre nom.",
};

export const faqItems = [
  {
    question: "Quel est le prix d'un site internet vitrine en 2026 ?",
    answer:
      "Comptez 2 000 à 3 500 € pour un site vitrine WordPress et 1 500 à 2 500 € pour un site statique HTML/CSS. Chez Sujee Design, la vitrine essentielle WordPress démarre à 2 750 € HT et la vitrine étendue, avec blog et deux langues, à 4 500 € HT. Le prix dépend du nombre de modèles de pages à dessiner, de la reprise éventuelle de l'existant et des contenus à produire.",
  },
  {
    question: "Quel budget pour une boutique en ligne ?",
    answer:
      "Une boutique Shopify clé en main sur un thème existant personnalisé démarre à 2 400 € HT, une boutique essentielle à 3 500 € HT, une boutique sur mesure à 6 500 € HT et un projet avancé à partir de 12 000 € HT. Une boutique WooCommerce se situe à 7 500 € HT jusqu'à 100 produits. Les repères de marché pour Shopify vont de 3 000 à 5 000 €.",
  },
  {
    question: "Site WordPress, Shopify ou sur mesure : comment choisir ?",
    answer:
      "WordPress convient quand vous voulez publier vos textes et vos articles vous-même. Shopify est fait pour vendre en ligne sans gérer de serveur. Le sur mesure s'impose quand le parcours, les fonctionnalités ou la performance sortent du cadre d'un CMS. Le prix suit cette logique : 2 750 € pour la vitrine WordPress de départ, 2 400 € pour la boutique Shopify de départ, 4 500 € pour un site sur mesure.",
  },
  {
    question: "Une refonte coûte-t-elle plus cher qu'un site neuf ?",
    answer:
      "Pas forcément. Un rafraîchissement visuel reste entre 1 000 et 1 500 €, une refonte partielle entre 2 000 et 4 000 €, une refonte complète entre 4 000 et 8 000 €. À périmètre égal, une refonte demande plus de temps qu'une création, parce qu'il faut d'abord auditer l'existant avant de le remplacer. Une refonte bien migrée peut coûter moins cher que perdre son trafic.",
  },
  {
    question: "Ces prix incluent-ils l'hébergement et le nom de domaine ?",
    answer:
      "Non. Le nom de domaine, l'hébergement, les licences et la maintenance sont des coûts récurrents, pris à votre nom. Comptez 5 à 50 € par an pour le domaine, 5 à 30 € par mois pour un hébergement correct et 30 à 70 € par mois de maintenance selon le niveau de suivi. Ces montants s'ajoutent au prix de création et doivent figurer séparément dans le devis.",
  },
  {
    question: "Puis-je ajouter des options à la formule choisie ?",
    answer:
      "Oui : charte graphique, shooting photo, visuels pour les réseaux, landing page de campagne, évolutions après la mise en ligne. Le calculateur de budget site web les additionne borne à borne avec le point de départ. Sachez qu'une refonte reprend souvent le travail précédent : compléter six mois plus tard coûte plus cher que d'intégrer l'option tout de suite.",
  },
  {
    question: "Combien de temps prend la création d'un site ?",
    answer:
      "Deux à trois semaines pour une vitrine WordPress essentielle, trois à quatre semaines pour une vitrine étendue, cinq à sept semaines pour une boutique WooCommerce, quatre à six semaines pour une boutique Shopify sur mesure. Le délai dépend surtout de la date de vos retours et de l'arrivée des contenus, pas du temps de développement seul.",
  },
  {
    question: "Le référencement est-il compris dans le prix ?",
    answer:
      "Les bases techniques le sont : structure des titres, balises, plan du site, données structurées, vitesse de chargement, version mobile recettée, adresses propres. La production de contenus éditoriaux pour gagner des positions et le suivi de performance sont une prestation séparée, facturée à la journée.",
  },
];

const SOMMAIRE = [
  { href: "#principe", label: "Ce que calcule l'outil" },
  { href: "#types", label: "Quatre types de site" },
  { href: "#formules", label: "Les formules par type" },
  { href: "#ecarts", label: "Deux sites à 3 000 €" },
  { href: "#absences", label: "Ce qui n'est pas compris" },
  { href: "#delais", label: "Les délais" },
  { href: "#devis", label: "Lire un devis" },
  { href: "#faq", label: "Questions" },
];

const FACTEURS = [
  {
    titre: "Le nombre de modèles de pages",
    texte:
      "Un site ne se facture pas au nombre de pages mais au nombre de gabarits à concevoir. Dix pages qui partagent trois modèles coûtent moins cher que six pages qui en demandent six. C'est le premier poste d'écart entre une vitrine essentielle et une vitrine étendue.",
  },
  {
    titre: "Le design sur mesure ou un thème adapté",
    texte:
      "Adapter un thème existant demande quelques heures. Dessiner une direction visuelle pour la marque demande des maquettes, des allers-retours et une intégration fidèle. C'est ce qui sépare une boutique clé en main à 2 400 € d'une boutique sur mesure à 6 500 €.",
  },
  {
    titre: "Les fonctionnalités et les intégrations",
    texte:
      "Réservation, paiement, espace client, formulaire avancé, connexion à un logiciel de facturation, multilingue. Chaque fonctionnalité ajoute du développement et surtout des cas limites à tester avant la mise en ligne.",
  },
  {
    titre: "Les contenus",
    texte:
      "Textes, photos, vidéos, catalogue produits. Quand les contenus arrivent prêts et triés, le projet avance. Quand il faut les rédiger, les photographier ou saisir cent fiches produits, cela devient une ligne du devis à part entière.",
  },
  {
    titre: "La reprise de l'existant",
    texte:
      "Pour une refonte, il faut d'abord comprendre ce qui existe : les pages qui positionnent, celles qui convertissent, les contenus à garder et les dettes techniques. Ce temps d'audit est compté dans le projet, et il évite de casser ce qui marche.",
  },
  {
    titre: "La performance et le référencement technique",
    texte:
      "Images optimisées, vitesse mobile, données structurées, plan du site. Invisible à l'écran, ce travail décide de ce que Google comprend et de ce que le visiteur attend. Il se prévoit dès la conception, pas en correctif après la mise en ligne.",
  },
];

const DELAIS = [
  { type: "Vitrine WordPress essentielle", delai: "2 à 3 semaines", depend: "Les textes et une décision rapide sur l'arborescence." },
  { type: "Vitrine WordPress étendue", delai: "3 à 4 semaines", depend: "La version bilingue et la reprise éventuelle d'un ancien site." },
  { type: "Boutique WooCommerce", delai: "5 à 7 semaines", depend: "Le catalogue produits et les moyens de paiement." },
  { type: "Boutique Shopify", delai: "1 à 6 semaines", depend: "Le niveau de personnalisation du thème et le nombre de produits travaillés." },
  { type: "Site sur mesure", delai: "3 à 6 semaines", depend: "Les gabarits et les fonctionnalités à développer." },
  { type: "Refonte", delai: "1 à 10 semaines", depend: "L'audit de l'existant et le plan de redirections." },
];

const ABSENCES = [
  {
    titre: "Le nom de domaine et l'hébergement",
    texte:
      "Ils s'ouvrent à votre nom et se renouvellent chaque année ou chaque mois. Un site dont vous ne détenez pas les accès n'est pas votre site.",
  },
  {
    titre: "Les licences et les abonnements",
    texte:
      "Thème premium, extensions de paiement ou de réservation, abonnement Shopify, outil d'emailing : ce sont des coûts récurrents qui ne s'arrêtent pas à la livraison.",
  },
  {
    titre: "Les textes et les photos",
    texte:
      "Sauf mention contraire au devis, vous fournissez les contenus. Un shooting photo sur place se chiffre à 250 € la demi-journée, 500 € la journée ; la rédaction se facture au temps passé.",
  },
  {
    titre: "Le référencement éditorial",
    texte:
      "La technique est dans le prix. Produire des pages qui répondent à de vraies recherches, puis suivre leurs positions, est un travail continu qui se facture à la journée ou au mois.",
  },
];

export function CalculateurSiteInternet() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Le prix d&apos;un site,
              <br />
              <span className={styles.accent}>type par type</span>
            </h1>
            <p className="intro">
              Un site vitrine, une boutique, un site sur mesure et une refonte ne se chiffrent pas
              de la même façon. Choisissez le type de projet, puis la formule : le prix de départ
              du studio s&apos;affiche, avec ce qui est compris et le délai. Quatre types, douze
              formules, aucun e-mail demandé.
            </p>
          </div>
        </div>
      </header>

      <ToolStage
        id="calculateur"
        title="Le calculateur par type de site"
        lead="Sélectionnez un type de projet puis une formule : le prix de départ, le délai et le périmètre s'affichent. Tout se passe dans votre navigateur."
      >
        <SiteTypeCalculator />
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
                  caption="Le prix d'un site suit ce qu'on lui demande : un type de projet, un niveau de formule, un périmètre écrit."
                />

                <h2 id="principe">Ce que calcule cet outil</h2>
                <p>
                  Le prix d&apos;un site internet ne dépend pas du nombre de pages. Il dépend du
                  type de projet, du nombre de modèles à dessiner, des fonctionnalités à développer
                  et des contenus à produire. Cet outil part du type de site qui ressemble le plus
                  à votre besoin, puis affiche la formule qui correspond au niveau de votre projet.
                </p>
                <p>
                  Chaque montant affiché est un prix de départ publié par le studio : les trois
                  formules WordPress, les quatre formules Shopify, les trois formules sur mesure et
                  les trois niveaux de refonte. Rien n&apos;est arrondi ni inventé. Le devis, lui,
                  se construit après un échange, parce que le périmètre réel dépend aussi de votre
                  secteur, de la date de vos retours et de qui fournit les textes et les photos.
                </p>
                <p>
                  Pour additionner des options chiffrées à un point de départ (charte graphique,
                  shooting photo, visuels réseaux), le{" "}
                  <Link href={routes.calculateurBudgetSite}>calculateur de budget site web</Link>{" "}
                  fait ce travail borne à borne. Cette page-ci répond à une autre question : quel
                  type de site, et quel niveau de formule, pour quel budget.
                </p>

                <h2 id="types">Quatre types de site, quatre logiques de prix</h2>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Fourchettes de départ par type de site, hors taxes, décembre 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Type de site</th>
                        <th scope="col" className={styles.price}>
                          De
                        </th>
                        <th scope="col">Repère de marché</th>
                        <th scope="col">Quand le choisir</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Site vitrine WordPress</th>
                        <td data-label="De" className={styles.price}>2 750 €</td>
                        <td data-label="Repère de marché">2 000 à 3 500 €</td>
                        <td data-label="Quand le choisir">
                          Vous voulez publier vos textes, vos images et vos articles vous-même.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Boutique Shopify</th>
                        <td data-label="De" className={styles.price}>2 400 €</td>
                        <td data-label="Repère de marché">3 000 à 5 000 €</td>
                        <td data-label="Quand le choisir">
                          Vous vendez en ligne sans vouloir gérer de serveur ni de mises à jour.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Site sur mesure</th>
                        <td data-label="De" className={styles.price}>4 500 €</td>
                        <td data-label="Repère de marché">4 500 à 15 000 €</td>
                        <td data-label="Quand le choisir">
                          Le parcours, les fonctionnalités ou la performance sortent du cadre d&apos;un CMS.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Refonte de site existant</th>
                        <td data-label="De" className={styles.price}>1 000 €</td>
                        <td data-label="Repère de marché">1 000 à 8 000 €</td>
                        <td data-label="Quand le choisir">
                          Un site existe déjà et il faut le reprendre sans perdre son référencement.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Un site statique HTML/CSS, sans base de données ni back-office, reste le point
                  d&apos;entrée le moins cher : 2 000 € HT. Il convient quand le contenu bouge peu.
                  Dès qu&apos;il faut publier souvent, former quelqu&apos;un ou gérer un catalogue,
                  WordPress ou Shopify prennent le relais. Un site sur mesure ne se justifie que si
                  vous avez besoin d&apos;un parcours, d&apos;une interface ou de performances que
                  ni WordPress ni Shopify ne rendent proprement.
                </p>

                <h2 id="formules">Les formules, type par type</h2>
                <p>
                  Derrière chaque type, un même écart revient : la formule d&apos;entrée couvre le
                  besoin essentiel, la formule intermédiaire ajoute des modèles, des langues ou du
                  contenu, la formule haute ajoute du sur mesure. Voici ce que chaque formule
                  comprend au prix affiché.
                </p>
                {TYPES_SITE.map((type) => (
                  <div key={type.id}>
                    <h3>{type.label}</h3>
                    <div className={styles.tableWrap}>
                      <table className={styles.table}>
                        <thead>
                          <tr>
                            <th scope="col">Formule</th>
                            <th scope="col" className={styles.price}>
                              Prix de départ
                            </th>
                            <th scope="col">Délai</th>
                            <th scope="col">Pour qui</th>
                          </tr>
                        </thead>
                        <tbody>
                          {type.formules.map((formule) => (
                            <tr key={formule.id}>
                              <th scope="row">{formule.nom}</th>
                              <td data-label="Prix de départ" className={styles.price}>
                                {formule.prix}
                              </td>
                              <td data-label="Délai">{formule.delai}</td>
                              <td data-label="Pour qui">{formule.pourQui}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p>
                      Le détail de chaque formule est sur le{" "}
                      <Link href={type.href}>{type.hrefLabel.toLowerCase()}</Link>.
                    </p>
                  </div>
                ))}

                <h2 id="ecarts">Pourquoi deux sites à 3 000 € ne se ressemblent pas</h2>
                <p>
                  Un devis à 3 000 € peut couvrir une vitrine WordPress de six pages en trois
                  semaines ou une boutique de soixante produits en dix semaines. Le montant ne dit
                  rien du périmètre : six postes expliquent l&apos;écart entre deux propositions.
                </p>
                {FACTEURS.map((facteur) => (
                  <p key={facteur.titre}>
                    <strong>{facteur.titre}.</strong> {facteur.texte}
                  </p>
                ))}
                <p>
                  Trois landings détaillent ces formules au prix près :{" "}
                  <Link href={routes.landingWordpress}>création de site WordPress</Link>,{" "}
                  <Link href={routes.landingShopify}>création de boutique Shopify</Link> et{" "}
                  <Link href={routes.landingSurMesure}>création de site sur mesure</Link>. Le{" "}
                  <Link href={routes.guidePrixSite}>guide du prix d&apos;un site vitrine</Link>{" "}
                  et le <Link href={routes.guidePrixRefonte}>guide de la refonte</Link>{/* */}{" "}
                  reprennent les mêmes grilles avec les coûts récurrents et la migration.
                </p>

                <h2 id="absences">Ce qu&apos;un prix de site ne comprend jamais</h2>
                <p>
                  Autant le dire franchement : le prix de création ne dit rien du coût de
                  possession. Quatre postes restent hors du calcul, parce qu&apos;ils dépendent de
                  vous ou se paient mensuellement.
                </p>
                {ABSENCES.map((item) => (
                  <p key={item.titre}>
                    <strong>{item.titre}.</strong> {item.texte}
                  </p>
                ))}
                <p className={styles.note}>
                  Un site vitrine correct se maintient autour de 40 à 100 € par mois, tout compris.
                  Un devis sérieux nomme ces lignes un par un, même quand il ne les facture pas.
                </p>

                <h2 id="delais">Les délais, du cadrage à la mise en ligne</h2>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Durées observées sur les projets du studio, décembre 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Projet</th>
                        <th scope="col" className={styles.price}>
                          Délai
                        </th>
                        <th scope="col">Ce qui décide vraiment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DELAIS.map((ligne) => (
                        <tr key={ligne.type}>
                          <th scope="row">{ligne.type}</th>
                          <td data-label="Délai" className={styles.price}>
                            {ligne.delai}
                          </td>
                          <td data-label="Ce qui décide vraiment">{ligne.depend}</td>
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

                <h2 id="devis">Lire un devis sans se faire raconter d&apos;histoires</h2>
                <p>
                  Trois choses, et vous pouvez les exiger de n&apos;importe quel prestataire. Le
                  périmètre : combien de modèles de pages, quelles fonctionnalités, quels contenus
                  fournis par qui. Les allers-retours : combien sont inclus, et ce qui se passe
                  au-delà. La propriété : à quel nom sont le domaine, l&apos;hébergement et le
                  code. Si ces trois points sont écrits, la comparaison entre deux devis devient
                  possible.
                </p>
                <p>
                  Le{" "}
                  <Link href={routes.modeleCahierDesCharges}>modèle de cahier des charges</Link>{" "}
                  reprend ces rubriques et se remplit en vingt minutes : c&apos;est le document à
                  envoyer pour recevoir des propositions comparables. Le détail de l&apos;offre
                  complète est sur la page{" "}
                  <Link href={serviceHref("site-ecommerce")}>site et e-commerce</Link>, et le{" "}
                  <Link href={routes.contact}>formulaire de contact</Link> reçoit votre périmètre
                  pour un premier retour sous 24 heures ouvrées.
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
              <p>Un type, un niveau, un devis.</p>
              <p className={styles.ctaText}>
                Le calculateur situe le prix de départ. Le devis, lui, précise le périmètre, les
                contenus et le calendrier.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Parler de mon site <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={serviceHref("site-ecommerce")}>
                Voir l&apos;offre sites et e-commerce
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
