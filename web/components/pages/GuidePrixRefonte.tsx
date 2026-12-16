import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import styles from "./GuidePrixLogo.module.css";
import { CoverFigure } from "./CoverFigure";

/**
 * Page /guides/prix-refonte-site (P11).
 *
 * Guide de prix dédié à la refonte d'un site existant : paliers, facteurs de
 * prix, migration et redirections, méthode, devis. Reprend la grammaire des
 * guides de prix du studio : bloc « En bref » en tête de page et en tête du
 * `FAQPage`, sommaire, tableaux, FAQ. Les fourchettes de marché sont des
 * repères constatés fin 2026 ; les prix du studio viennent de la grille
 * appliquée (500 € la journée, 62,50 € de l'heure, hors taxes).
 */
export const pageMeta = {
  title: "Combien coûte une refonte de site en 2026 ?",
  description:
    "Refonte de site en 2026 : prix, audit, migration et redirections. Ce que coûte un rafraîchissement, une refonte complète et ce qui se cache dans le devis.",
};

export const aeo = {
  question: "Combien coûte la refonte d'un site internet en 2026 ?",
  answer:
    "Une refonte de site coûte entre 1 000 € et 8 000 € selon qu'il s'agit d'un rafraîchissement visuel ou d'une reconstruction complète. Chez Sujee Design, une refonte ou évolution se facture 500 € par jour, soit 3 000 € pour six jours et 6 000 € pour douze jours. Un simple changement de thème peut rester sous 1 500 € ; une refonte complète avec audit, nouvelle arborescence, migration et redirections se situe entre 4 000 € et 8 000 €. Il faut y ajouter les coûts récurrents (domaine, hébergement, maintenance) et prévoir le temps de reprise des contenus. Une refonte mal migrée peut effacer des années de référencement : le plan de redirections 301 fait partie du budget, pas des finitions.",
};

export const faqItems = [
  {
    question: "Combien coûte une refonte de site en 2026 ?",
    answer:
      "Comptez 500 à 1 500 € pour un rafraîchissement visuel de un à trois jours, 2 000 à 4 000 € pour une refonte partielle de quatre à huit jours, et 4 000 à 8 000 € pour une refonte complète de huit à seize jours. Chez Sujee Design, la refonte est facturée 500 € la journée, avec un périmètre écrit avant de commencer. Une refonte de boutique en ligne dépasse généralement 6 000 €.",
  },
  {
    question: "Faut-il refaire tout le site ou seulement une partie ?",
    answer:
      "Cela dépend de ce qui ne fonctionne plus. Si la structure et le contenu sont bons mais que le design a vieilli, un rafraîchissement des modèles suffit. Si l'arborescence, la vitesse et la gestion des contenus sont en cause, une refonte partielle ou complète est plus rentable qu'une série de retouches. L'audit de l'existant tranche en une demi-journée : il liste ce qui se garde, ce qui se répare et ce qui se refait.",
  },
  {
    question: "Combien de temps dure une refonte de site ?",
    answer:
      "De une à trois semaines pour un rafraîchissement, de quatre à dix semaines pour une refonte complète. Le délai dépend surtout de l'audit initial, de la reprise des contenus et de la date de vos retours, pas du temps de développement seul. Une refonte de boutique en ligne demande souvent six à douze semaines.",
  },
  {
    question: "Une refonte fait-elle perdre le référencement ?",
    answer:
      "Seulement si la migration est mal faite. Un site refondu peut conserver ou améliorer ses positions à condition de préserver les adresses utiles, de rediriger les anciennes en 301 vers leur équivalent, de garder les contenus qui attirent du trafic et de vérifier l'indexation après la mise en ligne. Le risque principal vient des pages supprimées sans redirection et des redirections qui pointent toutes vers la page d'accueil.",
  },
  {
    question: "Qui s'occupe des redirections 301 ?",
    answer:
      "C'est au prestataire qui migre le site de les préparer et de les tester, avec votre validation sur la liste des adresses. Le travail comprend le relevé des URL existantes, la correspondance une à une avec les nouvelles adresses, la mise en place des règles, puis un contrôle avant et après la mise en ligne pour repérer les chaînes, les boucles et les 404.",
  },
  {
    question: "Peut-on garder les contenus et les images de l'ancien site ?",
    answer:
      "Oui, et c'est souvent souhaitable pour les pages qui positionnent et les visuels de marque. La reprise demande un tri : les textes utiles sont réécrits ou adaptés au nouveau parcours, les images sont recompressées aux bons formats, et les documents téléchargeables conservent leur adresse ou sont redirigés. Garder tout sans tri coûte souvent plus cher que repartir d'une structure claire.",
  },
  {
    question: "Refonte ou nouveau site : comment choisir ?",
    answer:
      "Si le site actuel répond encore au besoin et que son contenu mérite d'être gardé, une refonte coûte moins cher qu'une reconstruction. Si la technologie est obsolète, que le site est bloqué par des extensions ou que la sécurité n'est plus assurable, un nouveau site sur une base saine revient souvent au même prix avec moins de dettes techniques. L'audit donne la réponse chiffrée.",
  },
  {
    question: "Le prix inclut-il l'hébergement et la maintenance ?",
    answer:
      "Non. Le domaine, l'hébergement, les licences et la maintenance sont des coûts récurrents, pris à votre nom. Comptez 5 à 50 € par an pour le domaine, 5 à 30 € par mois pour un hébergement correct et 30 à 70 € par mois pour une maintenance de site vitrine. Ces montants s'ajoutent au prix de la refonte et doivent apparaître séparément dans le devis.",
  },
];

const SOMMAIRE = [
  { href: "#quand", label: "Quand refondre" },
  { href: "#niveaux", label: "Trois niveaux de refonte" },
  { href: "#prix", label: "Ce qui fait le prix" },
  { href: "#migration", label: "Migration et redirections" },
  { href: "#methode", label: "Déroulé d'une refonte" },
  { href: "#devis", label: "Le devis de refonte" },
  { href: "#nos-prix", label: "Nos prix" },
  { href: "#faq", label: "Questions" },
];

const NIVEAUX = [
  {
    niveau: "Rafraîchissement visuel",
    fourchette: "1 000 à 1 500 €",
    jours: "1 à 3 jours",
    inclus:
      "Nouveau thème ou nouvelle direction sur les modèles existants, images recompressées, correctifs mobiles. La structure et les adresses ne bougent pas.",
    limite:
      "Ne règle ni l'arborescence, ni la vitesse si le socle est mauvais, ni la migration d'un CMS obsolète.",
  },
  {
    niveau: "Refonte partielle",
    fourchette: "2 000 à 4 000 €",
    jours: "4 à 8 jours",
    inclus:
      "Refonte des modèles qui comptent (accueil, page service, contact), reprise triée des contenus, redirections des pages qui changent d'adresse.",
    limite:
      "Le socle technique et les contenus de fond restent en place : c'est le bon niveau quand le site fonctionne mais que le parcours et le design ne suivent plus.",
  },
  {
    niveau: "Refonte complète",
    fourchette: "4 000 à 8 000 €",
    jours: "8 à 16 jours",
    inclus:
      "Audit de l'existant, nouvelle arborescence, design des modèles, intégration, reprise des contenus, plan de migration et de redirections, recette avant mise en ligne.",
    limite:
      "Le niveau à prévoir quand la technologie, la structure et le contenu doivent être revus ensemble. Une boutique en ligne se situe au-delà, à partir de 6 000 €.",
  },
];

const FACTEURS = [
  {
    titre: "L'audit de l'existant",
    texte:
      "Avant de dessiner quoi que ce soit, il faut relever les pages qui positionnent, celles qui convertissent, les contenus à garder et les dettes techniques. Une demi-journée à une journée de travail, facturée au tarif journalier, qui évite de casser ce qui marche.",
  },
  {
    titre: "La reprise des contenus",
    texte:
      "Textes, photos, vidéos, documents téléchargeables. Quand les contenus sont prêts et triés, la refonte avance. Quand il faut les réécrire ou les produire, cela devient un projet dans le projet : c'est la ligne la plus souvent oubliée du devis.",
  },
  {
    titre: "Le nombre de modèles de pages",
    texte:
      "Une refonte ne se facture pas au nombre de pages mais au nombre de modèles distincts à concevoir : accueil, page service, étude de cas, article, contact, tunnel. Dix pages qui partagent trois modèles coûtent moins cher que six pages qui en demandent six.",
  },
  {
    titre: "La migration et les redirections",
    texte:
      "Relever les URL existantes, les faire correspondre une à une aux nouvelles, poser les 301, tester les chaînes et les 404 : c'est un travail à part, souvent omis des devis bas de gamme. Une refonte mal migrée peut effacer des années de référencement en une nuit.",
  },
  {
    titre: "Le design sur mesure ou un thème adapté",
    texte:
      "Adapter un thème demande quelques heures. Dessiner une direction visuelle pour la marque demande des maquettes, des allers-retours et une intégration fidèle. C'est le premier poste d'écart entre une refonte à 1 500 € et une refonte à 6 000 €.",
  },
  {
    titre: "Les fonctionnalités et les intégrations",
    texte:
      "Réservation, paiement, espace client, formulaire avancé, connexion à un logiciel de facturation, multilingue. Chaque fonctionnalité ajoute du développement et surtout des cas limites à tester avant la mise en ligne.",
  },
  {
    titre: "La performance et le référencement technique",
    texte:
      "Images optimisées, vitesse mobile, structure des titres, balises, plan du site, données structurées. Invisible à l'écran, ce travail décide de ce que Google comprend et de ce que le visiteur attend. Il se prévoit dès la conception, pas en correctif après la mise en ligne.",
  },
];

const MIGRATION = [
  {
    etape: "1. Relever les adresses existantes",
    texte:
      "Sitemap, crawl complet, export du CMS, pages qui reçoivent des clics dans Search Console. On obtient la liste réelle des URL à préserver, pas seulement celles du menu.",
  },
  {
    etape: "2. Faire correspondre ancienne et nouvelle adresse",
    texte:
      "Chaque URL utile reçoit une destination précise : la même page, une page équivalente ou, à défaut, la page parente la plus proche. Une redirection générale vers la page d'accueil ne transmet presque rien et brouille Google.",
  },
  {
    etape: "3. Poser des 301, pas des 302",
    texte:
      "La redirection permanente indique que l'ancienne adresse ne reviendra pas. Les règles sont écrites dans la configuration du serveur ou du CMS, testées sans chaîne (A vers B vers C) ni boucle, et les pages vraiment supprimées répondent 410 plutôt que de rediriger n'importe où.",
  },
  {
    etape: "4. Vérifier les ressources, pas seulement les pages",
    texte:
      "Images, PDF, scripts et fichiers téléchargeables doivent conserver leur chemin ou être redirigés. Un PDF qui tombe en 404 casse autant de liens qu'une page supprimée, et les images cassées abîment l'expérience comme le référencement.",
  },
  {
    etape: "5. Contrôler avant la mise en ligne",
    texte:
      "Sur la préproduction, on rejoue un échantillon d'anciennes URL, on vérifie les canoniques, le sitemap, le robots.txt et les balises noindex oubliées. La recette mobile et la vitesse passent avant la bascule, pas après.",
  },
  {
    etape: "6. Accompagner la mise en ligne",
    texte:
      "Le jour J : déploiement, nouveau sitemap envoyé dans Search Console, inspection des pages clés, ping IndexNow. Les 404 et les redirections sont surveillés dans Search Console pendant quatre à six semaines, le temps que Google recrawle.",
  },
  {
    etape: "7. Garder une porte de sortie",
    texte:
      "L'ancien site reste sauvegardé et restaurable pendant les premiers jours. Si une redirection manque ou qu'une page clé dysfonctionne, on corrige ou on revient en arrière sans improviser.",
  },
];

const METHODE = [
  { etape: "Audit de l'existant", duree: "0,5 à 1 jour", detail: "URL, contenus, performances, référencement, dettes techniques." },
  { etape: "Cadrage et arborescence", duree: "0,5 à 1 jour", detail: "Objectifs, périmètre écrit, plan de pages et contenus à garder." },
  { etape: "Design des modèles", duree: "2 à 4 jours", detail: "Maquettes des modèles clés, allers-retours compris dans le forfait." },
  { etape: "Intégration", duree: "2 à 5 jours", detail: "Développement responsive, performance, bases techniques du référencement." },
  { etape: "Reprise des contenus", duree: "1 à 3 jours", detail: "Réécriture, recompression des images, documents et PDF." },
  { etape: "Migration et redirections", duree: "0,5 à 1 jour", detail: "Correspondance des URL, 301, tests des chaînes et des 404." },
  { etape: "Recette et mise en ligne", duree: "0,5 à 1 jour", detail: "Tests mobile et desktop, bascule, sitemap, inspection Search Console." },
];

const DEVIS = [
  "L'audit de l'existant, ce qu'il comprend et ce qu'il coûte s'il est commandé seul.",
  "Le périmètre : nombre de modèles de pages, fonctionnalités, langues, pages reprises.",
  "Ce qui est inclus et ce qui ne l'est pas : textes, photos, traduction, référencement éditorial.",
  "La migration : relevé des URL, plan de redirections 301, tests avant et après la mise en ligne.",
  "Le nombre d'allers-retours prévu, et ce que coûte un aller-retour supplémentaire.",
  "Le délai, avec la date des contenus que vous devez fournir : c'est elle qui décide du calendrier.",
  "La propriété : code, nom de domaine, hébergement et accès à votre nom, et la sauvegarde de l'ancien site.",
  "Les coûts récurrents, annoncés séparément du prix de refonte, et le prix des interventions après la mise en ligne.",
];

const NOS_PRIX = [
  {
    offre: "Refonte ou évolution",
    range: "500 € / jour",
    contenu: "Travail à la journée, périmètre écrit avant de commencer, audit compris dans le temps",
  },
  {
    offre: "Migration et redirections",
    range: "inclus dans la refonte",
    contenu: "Relevé des URL, correspondance, 301, tests avant et après mise en ligne",
  },
  {
    offre: "Maintenance et interventions",
    range: "62,50 € / heure",
    contenu: "Mises à jour, corrections, évolutions ponctuelles après la mise en ligne",
  },
  {
    offre: "Site statique sur mesure",
    range: "2 000 €",
    contenu: "Repartir de zéro : HTML/CSS, cinq à sept pages, design sur mesure, rapide, sans base de données",
  },
  {
    offre: "Site vitrine WordPress",
    range: "2 750 €",
    contenu: "Repartir de zéro : cinq à dix pages, thème adapté, formation à la publication",
  },
  {
    offre: "Boutique Shopify",
    range: "dès 2 400 €",
    contenu: "Thème existant personnalisé (2 400 €) ou design sur mesure (6 500 €), catalogue, paiement, livraison",
  },
];

export function GuidePrixRefonte() {
  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Combien coûte
              <br />
              une <span className={styles.accent}>refonte</span> de site ?
            </h1>
            <p className="intro">
              Une refonte de site va de 1 000 € pour un rafraîchissement visuel à 8 000 € pour une
              reconstruction complète avec migration. Entre les deux, il y a le périmètre, la
              reprise des contenus et les redirections. Voici les paliers constatés fin 2026, ce
              qui fait varier la facture, et comment se déroule une migration propre.
            </p>
            <p className="intro">
              Pour situer votre cas en trente secondes, le{" "}
              <Link href={routes.calculateurBudgetSite}>calculateur de budget site</Link> additionne
              un palier et des options, borne à borne, sans laisser d&apos;e-mail.
            </p>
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
                  caption="Une refonte se juge sur ce qu'elle préserve autant que sur ce qu'elle change : trafic, contenus, parcours."
                />

                <h2 id="quand">Quand refondre son site, et quand s&apos;en dispenser</h2>
                <p>
                  Une refonte n&apos;est pas un budget de printemps. On la déclenche quand le site
                  ne rend plus le service attendu : il est lent sur mobile, le design a pris dix
                  ans, l&apos;arborescence ne correspond plus aux offres, le CMS accumule les
                  extensions ou personne ne peut plus publier un contenu sans appeler un
                  développeur. Autre signal fréquent : des pages qui existent mais que ni Google ni
                  vos visiteurs ne trouvent, faute de structure claire.
                </p>
                <p>
                  À l&apos;inverse, un site qui charge vite, dont les contenus sont à jour et qui
                  génère des demandes n&apos;a pas besoin d&apos;être refondu. Un rafraîchissement
                  des visuels, une passe de performance et quelques pages ajoutées coûtent moins
                  cher et suffisent. Le{" "}
                  <Link href={routes.guidePrixSite}>guide du prix d&apos;un site internet</Link>{" "}
                  détaille les coûts d&apos;une création neuve : il aide à comparer refaire ou
                  réparer.
                </p>

                <h2 id="niveaux">Trois niveaux de refonte, trois budgets</h2>
                <p>
                  Le mot « refonte » recouvre des travaux très différents. Un changement de thème
                  n&apos;est pas une reconstruction. Voici les trois niveaux qui reviennent le plus
                  souvent, avec le temps de travail et ce qu&apos;ils laissent de côté.
                </p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Paliers observés pour une refonte de site vitrine, hors taxes, fin 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Niveau</th>
                        <th scope="col" className={styles.price}>
                          Fourchette
                        </th>
                        <th scope="col">Ce qui est inclus</th>
                        <th scope="col">Ce qui reste de côté</th>
                      </tr>
                    </thead>
                    <tbody>
                      {NIVEAUX.map((ligne) => (
                        <tr key={ligne.niveau}>
                          <th scope="row">
                            {ligne.niveau}
                            <br />
                            <span className={styles.note}>{ligne.jours}</span>
                          </th>
                          <td data-label="Fourchette" className={styles.price}>
                            {ligne.fourchette}
                          </td>
                          <td data-label="Ce qui est inclus">{ligne.inclus}</td>
                          <td data-label="Ce qui reste de côté">{ligne.limite}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="prix">Ce qui fait le prix d&apos;une refonte</h2>
                <p>
                  Sept postes expliquent l&apos;écart entre un devis à 1 200 € et un devis à
                  6 000 €. Aucun n&apos;est décoratif : chacun correspond à des heures réelles et à
                  un risque précis pour votre activité.
                </p>
                {FACTEURS.map((facteur) => (
                  <p key={facteur.titre}>
                    <strong>{facteur.titre}.</strong> {facteur.texte}
                  </p>
                ))}

                <h2 id="migration">Migration et redirections : le poste qu&apos;on oublie</h2>
                <p>
                  C&apos;est le moment où une refonte peut faire des dégâts. Un site qui perd ses
                  adresses sans redirections perd aussi ses liens entrants, ses positions et son
                  trafic de recherche. La migration n&apos;est pas une finition : c&apos;est une
                  étape du projet, avec sa checklist et ses tests.
                </p>
                {MIGRATION.map((ligne) => (
                  <p key={ligne.etape}>
                    <strong>{ligne.etape}.</strong> {ligne.texte}
                  </p>
                ))}
                <p>
                  Deux erreurs reviennent assez souvent pour être nommées. La première consiste à
                  rediriger toutes les anciennes pages vers l&apos;accueil : Google comprend qu&apos;elles
                  ont disparu, et les positions chutent. La seconde consiste à oublier les pages
                  utiles qui ne sont pas dans le menu (articles, fiches produits, anciennes offres) :
                  elles ne figurent dans aucun plan et tombent en 404. Un relevé par crawl et par
                  Search Console évite les deux.
                </p>

                <h2 id="methode">Comment se déroule une refonte, étape par étape</h2>
                <p>
                  À 500 € la journée, voici les ordres de grandeur d&apos;une refonte de site
                  vitrine. Les durées sont données à titre indicatif : elles dépendent surtout de la
                  date de vos retours et de l&apos;arrivée des contenus.
                </p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Temps de travail par étape, hors échanges clients, fin 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Étape</th>
                        <th scope="col" className={styles.price}>
                          Durée
                        </th>
                        <th scope="col">Ce qui s&apos;y décide</th>
                      </tr>
                    </thead>
                    <tbody>
                      {METHODE.map((ligne) => (
                        <tr key={ligne.etape}>
                          <th scope="row">{ligne.etape}</th>
                          <td data-label="Durée" className={styles.price}>
                            {ligne.duree}
                          </td>
                          <td data-label="Ce qui s'y décide">{ligne.detail}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  La refonte d&apos;un site existant demande souvent plus de travail qu&apos;une
                  création neuve, à périmètre égal : il faut comprendre ce qui existe avant de le
                  remplacer. C&apos;est pourquoi une refonte se facture au temps réel plutôt qu&apos;à
                  un forfait de page. Le{" "}
                  <Link href={routes.guideAgenceFreelance}>guide agence ou freelance</Link> aide à
                  choisir à qui confier ce travail, et le{" "}
                  <Link href={routes.modeleCahierDesCharges}>modèle de cahier des charges</Link>{" "}
                  liste les blocs à remplir avant de demander des devis comparables.
                </p>

                <h2 id="devis">Ce qu&apos;un devis de refonte doit contenir</h2>
                <p>
                  Un devis de refonte se juge sur ce qu&apos;il précise, pas sur son montant. Huit
                  points doivent y figurer, sinon la comparaison entre deux offres ne veut rien
                  dire.
                </p>
                <ul>
                  {DEVIS.map((ligne) => (
                    <li key={ligne}>{ligne}</li>
                  ))}
                </ul>
                <p>
                  Si le projet comprend aussi une nouvelle identité, le guide du{" "}
                  <Link href={routes.guidePrixIdentite}>prix d&apos;une identité visuelle</Link> et
                  la page{" "}
                  <Link href={serviceHref("site-ecommerce")}>sites et e-commerce</Link> détaillent
                  ce qui est livré, poste par poste. Le{" "}
                  <Link href={routes.guidePrixLogo}>prix d&apos;un logo</Link> et celui d&apos;une{" "}
                  <Link href={routes.guidePrixCharte}>charte graphique</Link> complètent le
                  périmètre quand la refonte touche aussi la marque.
                </p>

                <h2 id="nos-prix">Nos prix pour une refonte</h2>
                <p>
                  Tarifs du studio, hors taxes, fin 2026. Ce sont des prix de départ : le devis les
                  précise selon le niveau de refonte, le nombre de modèles de pages et les
                  fonctionnalités demandées. Le{" "}
                  <Link href={routes.calculateurBudgetSite}>calculateur de budget site</Link>{" "}
                  montre directement le total d&apos;une offre et de ses options.
                </p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Prix de départ, hors taxes, avant devis.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Offre</th>
                        <th scope="col" className={styles.price}>
                          Prix de départ
                        </th>
                        <th scope="col">Ce qui est inclus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {NOS_PRIX.map((ligne) => (
                        <tr key={ligne.offre}>
                          <th scope="row">{ligne.offre}</th>
                          <td data-label="Prix de départ" className={styles.price}>
                            {ligne.range}
                          </td>
                          <td data-label="Ce qui est inclus">{ligne.contenu}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={styles.note}>
                  Les coûts récurrents (domaine, hébergement, licences, maintenance) ne sont pas
                  inclus : ils sont pris à votre nom, et vous les gardez si nous arrêtons de
                  travailler ensemble. Les textes et les photos sont fournis par vous, sauf mention
                  contraire au devis.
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
              <p>Un site à refondre, pas à deviner.</p>
              <p className={styles.ctaText}>
                Envoyez l&apos;adresse de votre site actuel : je reviens avec un ordre de prix, ce
                qui mérite d&apos;être gardé et ce qu&apos;il faudra migrer.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Parler de ma refonte <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={serviceHref("site-ecommerce")}>
                Voir l&apos;offre sites et e-commerce
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
