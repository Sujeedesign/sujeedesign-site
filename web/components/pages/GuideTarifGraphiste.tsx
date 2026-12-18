import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import styles from "./GuidePrixLogo.module.css";
import { CoverFigure } from "./CoverFigure";

/**
 * Page /guides/tarif-graphiste-freelance (M1).
 *
 * Guide de tarif d'un graphiste freelance en 2026 : taux horaire et journalier,
 * grille par livrable, temps réel derrière chaque prix, ce qui fait varier un
 * devis. Tous les montants viennent de la grille CRM du studio (décembre 2026,
 * tarif journalier unique de 500 €, soit 62,50 € l'heure) et des repères de
 * marché qui l'accompagnent. Les fourchettes sont indiquées, pas des prix fixes.
 */
export const pageMeta = {
  title: "Tarif d'un graphiste freelance en 2026",
  description:
    "Taux horaire, journalier et prix par livrable d'un graphiste freelance en 2026 : logo, flyer, affiche, menu, posts. Les fourchettes et le temps réel.",
};

export const aeo = {
  question: "Quel est le tarif d'un graphiste freelance en 2026 ?",
  answer:
    "Un graphiste freelance facture le plus souvent entre 250 € la demi-journée et 500 € la journée, soit 62,50 € l'heure chez Sujee Design. À la tâche, comptez 25 € pour une story, 40 € pour un post réseaux, 180 € pour un menu de restaurant ou une carte de visite, 220 € pour un flyer A5, 320 € pour une affiche A2 et 800 € pour un logo en trois pistes. Ces montants sont des prix de départ hors taxes : le nombre de propositions, les déclinaisons, les droits d'utilisation et l'urgence font varier la facture.",
};

export const faqItems = [
  {
    question: "Combien coûte un graphiste freelance au taux horaire ?",
    answer:
      "Chez Sujee Design, le tarif est unique : 500 € la journée, 250 € la demi-journée et 62,50 € l'heure, quel que soit le type de travail. Ce n'est pas un prix au rabais ni un tarif au forfait déguisé : c'est le temps passé qui est facturé, avec un périmètre écrit avant de commencer. Sur le marché français, un indépendant confirmé se situe généralement dans une fourchette comparable, avec des écarts selon la spécialité, la région et l'ancienneté.",
  },
  {
    question: "Pourquoi un logo coûte 800 € et pas 200 € ?",
    answer:
      "Un logo en trois pistes demande environ treize heures : le brief, la recherche, trois directions dessinées, deux séries de retouches, puis les fichiers sources. À 62,50 € l'heure, cela fait 812 €, arrondi à 800 €. Un logo à 200 € existe : c'est souvent une seule proposition, livrée en PNG, sans déclinaisons ni fichiers vectoriels. Ce n'est pas le même travail et ce n'est pas le même usage.",
  },
  {
    question: "Combien coûte un menu de restaurant ou une carte ?",
    answer:
      "Un menu ou une carte de restaurant se situe à 180 € HT chez Sujee Design, pour une création et une mise en page jusqu'à quatre pages. Le repère de marché va de 120 à 350 €. Le prix monte si le menu compte davantage de pages, s'il faut plusieurs versions (salle, emporter, saison) ou si la charte graphique n'existe pas encore et qu'il faut la créer en même temps.",
  },
  {
    question: "Quel tarif pour une affiche ou un flyer ?",
    answer:
      "Un flyer A5 ou A6 recto-verso démarre à 220 € HT (marché 150 à 450 €), une affiche A2 à 320 € HT (marché 250 à 500 €) et une affiche A1 ou A0 à 500 € HT (marché 300 à 700 €). Le format joue, mais surtout le contenu : une affiche qui doit se lire à dix mètres ne se compose pas comme un flyer qu'on tient en main.",
  },
  {
    question: "Combien coûtent des visuels pour les réseaux sociaux ?",
    answer:
      "Un post réseaux démarre à 40 € HT à l'unité, une story à 25 € HT, un pack de dix posts à 410 € HT. Pour une campagne, le pack flyer et trois stories se situe à 300 € HT. Les repères de marché vont de 25 à 80 € le post. Le tarif à l'unité baisse quand les visuels partagent un même système graphique.",
  },
  {
    question: "Le graphiste facture-t-il au temps ou au forfait ?",
    answer:
      "Les deux existent. Les livrables standard (flyer, affiche, menu, logo, charte) ont un forfait affiché, adossé au temps qu'ils demandent réellement. Les projets qui sortent du cadre (refonte d'identité, déclinaison de marque, direction artistique) sont facturés à la journée, 500 €. Demandez toujours si le montant est un forfait fermé ou une estimation au temps : cela change la façon de borner le projet.",
  },
  {
    question: "Faut-il payer des droits d'utilisation en plus du tarif ?",
    answer:
      "Non pour un usage courant : le logo, la charte et les supports du quotidien sont livrés avec leur cession pour l'usage prévu, sans supplément. Des droits particuliers peuvent s'appliquer pour une campagne publicitaire, une diffusion internationale ou une exclusivité sectorielle. Ces conditions doivent être écrites dans le devis, pas découvertes après livraison.",
  },
  {
    question: "Combien de retouches sont incluses dans un tarif ?",
    answer:
      "Pour un logo, deux séries de retouches sur la piste choisie sont incluses. Pour un flyer ou une affiche, comptez un à deux allers-retours. Au-delà, le temps supplémentaire se facture au tarif horaire. C'est la règle la plus utile à poser avant de commencer : elle évite les allers-retours sans fin et les mauvaises surprises des deux côtés.",
  },
  {
    question: "Un graphiste freelance est-il plus cher qu'un studio ?",
    answer:
      "Pas forcément. Un freelance facture son temps sans structure à financer, mais ne couvre qu'un métier. Un studio ou une agence ajoute la direction artistique, la coordination et parfois la production web. À taux horaire comparable, ce qui change est le nombre de disciplines couvertes et la disponibilité. Le guide agence ou freelance détaille ce qui se joue au-delà du prix.",
  },
];

const SOMMAIRE = [
  { href: "#taux", label: "Horaire ou journalier" },
  { href: "#grille", label: "Les tarifs par livrable" },
  { href: "#temps", label: "Le temps derrière le prix" },
  { href: "#variations", label: "Ce qui fait varier un devis" },
  { href: "#freelance", label: "Freelance ou studio" },
  { href: "#devis", label: "Demander un devis" },
  { href: "#nos-prix", label: "Nos prix" },
  { href: "#faq", label: "Questions" },
];

const HEURE = 62.5;

/** Convertit un prix au tarif horaire du studio en libellé de durée lisible. */
function equivalenceTemps(prix: number): string {
  const minutes = Math.round((prix / HEURE) * 60);
  const heures = Math.floor(minutes / 60);
  const reste = minutes % 60;
  if (heures === 0) return `${reste} min`;
  if (reste === 0) return `${heures} h`;
  return `${heures} h ${String(reste).padStart(2, "0")}`;
}

const TAUX = [
  {
    unite: "Heure",
    prix: "62,50 €",
    usage: "Utile pour les retouches, les petites modifications, un conseil ciblé.",
  },
  {
    unite: "Demi-journée",
    prix: "250 €",
    usage: "Une séance de travail courte : une affiche, une série de trois visuels, un arbitrage technique.",
  },
  {
    unite: "Journée",
    prix: "500 €",
    usage: "Le standard des projets : une maquette de site, un début de charte, un lot de supports imprimés.",
  },
];

const GRILLE = [
  { livrable: "Story réseaux sociaux", prix: 25, marche: "15 à 50 €", note: "Un visuel vertical, décliné d'une charte." },
  { livrable: "Post réseaux sociaux", prix: 40, marche: "25 à 80 €", note: "Un visuel au format du réseau, texte et logo inclus." },
  { livrable: "Retouche photo", prix: 40, marche: "25 à 80 €", note: "Détourage, couleurs, retouches locales." },
  { livrable: "Carte de visite recto-verso", prix: 180, marche: "120 à 350 €", note: "Création complète, fichier prêt à imprimer." },
  { livrable: "Menu ou carte de restaurant", prix: 180, marche: "120 à 350 €", note: "Mise en page jusqu'à quatre pages." },
  { livrable: "Flyer A5 ou A6 recto-verso", prix: 220, marche: "150 à 450 €", note: "Un à deux allers-retours inclus." },
  { livrable: "Panneau ou signalétique 1 × 1 m", prix: 280, marche: "180 à 600 €", note: "Fichier prêt à imprimer, grandes dimensions." },
  { livrable: "Affiche A2", prix: 320, marche: "250 à 500 €", note: "Lisible à distance, hiérarchie courte." },
  { livrable: "Papeterie professionnelle", prix: 350, marche: "150 à 500 €", note: "En-tête, carte et enveloppe coordonnés." },
  { livrable: "Roll-up 85 × 200 cm", prix: 390, marche: "250 à 800 €", note: "Visuel de stand, lecture à hauteur de regard." },
  { livrable: "Pack dix posts réseaux sociaux", prix: 410, marche: "300 à 800 €", note: "Dix publications déclinées selon la charte." },
  { livrable: "Affiche A1 ou A0", prix: 500, marche: "300 à 700 €", note: "Affichage grand format, contrainte d'impression." },
  { livrable: "Dépliant deux ou trois volets A4", prix: 580, marche: "350 à 1 200 €", note: "Création graphique complète, pliage pensé." },
  { livrable: "Plaquette commerciale", prix: 710, marche: "400 à 1 500 €", note: "Quatre à huit pages, flux de lecture." },
  { livrable: "Logo, création complète trois pistes", prix: 800, marche: "600 à 1 500 €", note: "Brief, trois pistes, deux séries de retouches, sources." },
  { livrable: "Logo avec déclinaisons", prix: 1100, marche: "800 à 1 500 €", note: "Logo et déclinaisons principales." },
  { livrable: "Charte graphique", prix: 1200, marche: "900 à 2 500 €", note: "Logo, palette, typographies, règles d'usage." },
  { livrable: "Identité visuelle complète", prix: 2200, marche: "1 500 à 4 000 €", note: "Logo, charte et déclinaisons principales." },
];

const TEMPS = [
  { tache: "Post réseaux (1 unité)", heures: "≈ 40 min", detail: "Recherche du visuel, composition, texte, export aux formats du réseau." },
  { tache: "Flyer A5 recto-verso", heures: "≈ 3 h 30", detail: "Cadrage du message, mise en page, deux allers-retours, fichier imprimeur." },
  { tache: "Menu de restaurant", heures: "≈ 3 h", detail: "Hiérarchie des plats, mise en page jusqu'à quatre pages, fichier prêt à imprimer." },
  { tache: "Affiche A2", heures: "≈ 5 h", detail: "Direction visuelle, composition lisible à distance, adaptation au format." },
  { tache: "Plaquette commerciale", heures: "≈ 11 h", detail: "Structure narrative, quatre à huit pages, relecture des textes et export." },
  { tache: "Logo trois pistes", heures: "≈ 13 h", detail: "Brief, recherche, trois directions, deux séries de retouches, fichiers sources." },
  { tache: "Charte graphique", heures: "≈ 19 h", detail: "Logo, palette, typographies, règles d'usage, déclinaisons et export." },
  { tache: "Identité visuelle complète", heures: "≈ 35 h", detail: "Logo, charte et déclinaisons principales, soit environ une semaine de travail." },
];

const VARIATIONS = [
  {
    titre: "Le nombre de propositions",
    texte:
      "Une seule piste dessinée coûte moins cher que trois. Le forfait logo du studio comprend trois pistes et deux séries de retouches sur celle qui est choisie : c'est le temps de recherche et d'exploration qui se paie, pas le dessin final.",
  },
  {
    titre: "Les déclinaisons",
    texte:
      "Un logo seul n'est pas un logo avec ses variantes. Déclinaisons horizontale, verticale, icône, version monochrome, favicon : chaque version se dessine, se vérifie à petite taille et s'exporte. Le logo avec déclinaisons passe de 800 à 1 100 €.",
  },
  {
    titre: "Les droits d'utilisation",
    texte:
      "L'usage courant (site, cartes, supports, réseaux) est inclus. Une campagne publicitaire, une diffusion internationale ou une exclusivité sectorielle se négocient à part, en pourcentage ou en forfait. À demander explicitement si le visuel doit sortir de votre cadre habituel.",
  },
  {
    titre: "L'urgence",
    texte:
      "Une demande livrée en 24 ou 48 heures passe devant les autres projets. Elle ne coûte pas plus de travail, mais elle impose de réorganiser le planning : comptez une majoration, à annoncer dans le devis et jamais après.",
  },
  {
    titre: "Le nombre de retouches",
    texte:
      "Deux séries de retouches sont incluses sur un logo, un à deux allers-retours sur un flyer. Au-delà, le temps se facture à l'heure. Poser cette règle au départ évite la demande infinie et la fatigue de part et d'autre.",
  },
  {
    titre: "Les formats et la déclinaison",
    texte:
      "Un même visuel décliné en affiche, post, story et bannière n'est pas quatre créations : c'est une création et des adaptations. Une adaptation coûte moins cher qu'un nouveau visuel, à condition d'être prévue dès le départ.",
  },
  {
    titre: "La préparation des contenus",
    texte:
      "Des textes prêts, des photos en bonne résolution et un brief clair accélèrent tout. À l'inverse, la mise au propre de contenus brouillons ou la recherche d'images se facturent au temps passé, même si personne ne l'avait écrit.",
  },
];

const DEVIS = [
  "Le périmètre : ce qui est livré, en combien de propositions et de formats.",
  "Le temps ou le forfait : un montant fermé ou une estimation à la journée.",
  "Le nombre d'allers-retours inclus, et le tarif de chaque tour supplémentaire.",
  "Les droits d'utilisation cédés : supports, territoires, durée.",
  "Les fichiers livrés : vectoriel, PNG, PDF prêt à imprimer, sources.",
  "Les coûts qui ne sont pas inclus : impression, photos, banques d'images, polices sous licence.",
  "Les délais de chaque étape, et ce qui les fait glisser.",
  "Les conditions de paiement et d'acompte.",
];

export function GuideTarifGraphiste() {
  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Combien prend
              <br />
              un <span className={styles.accent}>graphiste</span> freelance ?
            </h1>
            <p className="intro">
              Un graphiste freelance facture le plus souvent au temps : 62,50 € l&apos;heure, 250 €
              la demi-journée, 500 € la journée chez Sujee Design. À la tâche, la grille va de 25 €
              pour une story à 2 200 € pour une identité complète. Voici les tarifs par livrable,
              le temps que chacun représente réellement, et ce qui fait varier un devis.
            </p>
            <p className="intro">
              Pour situer votre propre budget, le{" "}
              <Link href={routes.calculateurBudgetIdentite}>calculateur de budget identité</Link>{" "}
              additionne un point de départ et des options, borne à borne, sans e-mail.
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
                  slug="identite-visuelle"
                  alt="Planche de recherche d'identité visuelle : palette, typographies et déclinaisons de logo."
                  caption="Un tarif de graphiste rémunère du temps de conception, pas un nombre de fichiers."
                />

                <h2 id="taux">Horaire, demi-journée ou journalier : comment se lit un taux</h2>
                <p>
                  La première question à poser à un graphiste freelance n&apos;est pas « combien
                  pour un logo » mais « comment facturez-vous ». Trois usages cohabitent : le
                  tarif horaire pour les petites interventions, la demi-journée ou la journée pour
                  les projets, le forfait pour un livrable standard dont le temps est connu. Chez
                  Sujee Design, le taux est unique quel que soit le travail : 500 € la journée,
                  250 € la demi-journée, 62,50 € l&apos;heure, hors taxes.
                </p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Taux horaires du studio, hors taxes, décembre 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Unité</th>
                        <th scope="col" className={styles.price}>
                          Tarif
                        </th>
                        <th scope="col">Quand c&apos;est pertinent</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TAUX.map((ligne) => (
                        <tr key={ligne.unite}>
                          <th scope="row">{ligne.unite}</th>
                          <td data-label="Tarif" className={styles.price}>
                            {ligne.prix}
                          </td>
                          <td data-label="Quand c'est pertinent">{ligne.usage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Un taux horaire n&apos;est pas un salaire : il couvre le temps de conception, les
                  logiciels et les polices sous licence, les échanges et les retouches, la
                  préparation des fichiers, et les heures non facturées (prospection, devis,
                  comptabilité). Un freelance qui applique 62,50 € l&apos;heure ne touche pas
                  62,50 € par heure travaillée sur un projet.
                </p>

                <h2 id="grille">Les tarifs par livrable en 2026</h2>
                <p>
                  Voici la grille du studio pour les livrables les plus demandés, à côté du repère
                  de marché qui l&apos;accompagne. Ce sont des prix de départ, hors taxes, pour un
                  périmètre standard : le devis les précise selon le contenu réel, le nombre de
                  retouches et les déclinaisons. Les fourchettes de marché servent de garde-fou :
                  un prix très inférieur signale presque toujours un périmètre incomplet.
                </p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Prix de départ par livrable, hors taxes, décembre 2026. Le repère de marché
                      est une borne observée, pas un tarif pratiqué.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Livrable</th>
                        <th scope="col" className={styles.price}>
                          Prix de départ
                        </th>
                        <th scope="col">Repère de marché</th>
                        <th scope="col">Équivalent temps</th>
                      </tr>
                    </thead>
                    <tbody>
                      {GRILLE.map((ligne) => (
                        <tr key={ligne.livrable}>
                          <th scope="row">
                            {ligne.livrable}
                            <br />
                            <span className={styles.note}>{ligne.note}</span>
                          </th>
                          <td data-label="Prix de départ" className={styles.price}>
                            {ligne.prix.toLocaleString("fr-FR")} €
                          </td>
                          <td data-label="Repère de marché">{ligne.marche}</td>
                          <td data-label="Équivalent temps">{equivalenceTemps(ligne.prix)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Les deux colonnes se lisent ensemble. Un menu de restaurant à 180 € correspond à
                  trois heures de travail au taux du studio : c&apos;est cohérent avec un repère de
                  marché de 120 à 350 €. Un post réseaux à 40 € représente une quarantaine de
                  minutes : dessous, on ne paie plus une création, on paie une retouche de gabarit.
                </p>

                <h2 id="temps">Ce que le prix représente en heures</h2>
                <p>
                  Le temps de travail réel derrière chaque livrable est la donnée qui manque le plus
                  souvent aux devis. Voici comment se décomposent les tâches les plus courantes,
                  avec la ventilation indicative d&apos;un logo en trois pistes :
                </p>
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <caption className={styles.caption}>
                      Équivalent temps au tarif de 62,50 € l&apos;heure, décembre 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Tâche</th>
                        <th scope="col" className={styles.price}>
                          Temps
                        </th>
                        <th scope="col">Ce qui s&apos;y passe</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TEMPS.map((ligne) => (
                        <tr key={ligne.tache}>
                          <th scope="row">{ligne.tache}</th>
                          <td data-label="Temps" className={styles.price}>
                            {ligne.heures}
                          </td>
                          <td data-label="Ce qui s'y passe">{ligne.detail}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Le logo en trois pistes se décompose ainsi : une heure de brief et de cadrage,
                  trois heures de recherche et de croquis, cinq heures pour dessiner trois
                  directions, trois heures de retouches sur la piste retenue, une heure de
                  vectorisation et d&apos;export des fichiers. Total : treize heures, soit 812 € au
                  taux horaire, arrondi au forfait de 800 €. C&apos;est ce que le{" "}
                  <Link href={routes.guidePrixLogo}>guide du prix d&apos;un logo</Link> détaille
                  palier par palier.
                </p>

                <h2 id="variations">Ce qui fait varier un devis de graphiste</h2>
                <p>
                  Deux devis pour « un flyer » peuvent passer du simple au triple. Sept postes
                  expliquent l&apos;écart, et aucun n&apos;est du caprice : chacun correspond à des
                  heures réelles.
                </p>
                {VARIATIONS.map((item) => (
                  <p key={item.titre}>
                    <strong>{item.titre}.</strong> {item.texte}
                  </p>
                ))}
                <p>
                  Le brief est le meilleur levier de prix. Un{" "}
                  <Link href={routes.generateurBriefIdentite}>brief identité généré</Link> en dix
                  questions, ou un simple paragraphe qui dit à qui le visuel parle et où il sera
                  diffusé, fait gagner un aller-retour et souvent plusieurs dizaines d&apos;euros.
                </p>

                <h2 id="freelance">Freelance ou studio : ce que le tarif raconte</h2>
                <p>
                  À taux horaire comparable, un freelance et un studio ne vendent pas la même
                  chose. Le freelance est souvent spécialisé : identité, édition, web ou motion. Il
                  travaille seul, décide vite et coûte rarement des frais de structure. Le studio
                  ou l&apos;agence ajoute la direction artistique, la coordination, parfois la
                  production web et photo, et facture cette organisation.
                </p>
                <p>
                  La bonne question n&apos;est donc pas « qui est le moins cher » mais « ai-je
                  besoin d&apos;un métier ou de plusieurs ». Pour un logo, des cartes et un menu,
                  un freelance suffit. Pour une marque complète avec site, photo et campagne, un
                  interlocuteur qui couvre la chaîne évite les allers-retours entre prestataires.
                  Le <Link href={routes.guideAgenceFreelance}>guide agence ou freelance</Link>{" "}
                  détaille les signaux qui doivent alerter avant de signer.
                </p>

                <h2 id="devis">Demander un devis à un graphiste freelance</h2>
                <p>
                  Un devis de graphiste se compare sur ce qu&apos;il précise, pas sur son montant.
                  Huit points doivent y figurer, sinon la comparaison entre deux propositions ne
                  veut rien dire.
                </p>
                <ul>
                  {DEVIS.map((ligne) => (
                    <li key={ligne}>{ligne}</li>
                  ))}
                </ul>
                <p>
                  Côté client, trois informations accélèrent tout : à qui le support parle, où il
                  sera diffusé (écran, impression, réseaux), et à quelle date il doit être prêt.
                  Un devis honnête dira toujours ce qu&apos;il ne comprend pas : impression, photos,
                  polices sous licence, déclinaisons supplémentaires. Le guide du{" "}
                  <Link href={routes.guidePrixIdentite}>prix d&apos;une identité visuelle</Link> et
                  celui de la{" "}
                  <Link href={routes.guidePrixCharte}>charte graphique</Link> complètent le
                  périmètre quand le projet dépasse un livrable isolé.
                </p>

                <h2 id="nos-prix">Nos prix pour une création graphique</h2>
                <p>
                  Tarifs du studio, hors taxes, décembre 2026. Ce sont des prix de départ : le
                  devis les précise selon le contenu, le nombre de retouches et les formats
                  demandés. Le{" "}
                  <Link href={routes.calculateurBudgetIdentite}>
                    calculateur de budget identité
                  </Link>{" "}
                  montre directement le total d&apos;une offre et de ses options, et la page{" "}
                  <Link href={serviceHref("direction-artistique")}>direction artistique</Link>{" "}
                  décrit l&apos;accompagnement au-delà du livrable.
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
                      <tr>
                        <th scope="row">Logo, trois pistes</th>
                        <td data-label="Prix de départ" className={styles.price}>
                          800 €
                        </td>
                        <td data-label="Ce qui est inclus">
                          Brief, trois pistes, deux séries de retouches, fichiers sources.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Logo avec déclinaisons</th>
                        <td data-label="Prix de départ" className={styles.price}>
                          1 100 €
                        </td>
                        <td data-label="Ce qui est inclus">
                          Création du logo et déclinaisons principales.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Charte graphique</th>
                        <td data-label="Prix de départ" className={styles.price}>
                          1 200 €
                        </td>
                        <td data-label="Ce qui est inclus">
                          Logo, palette, typographies et règles d&apos;usage.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Identité visuelle complète</th>
                        <td data-label="Prix de départ" className={styles.price}>
                          2 200 €
                        </td>
                        <td data-label="Ce qui est inclus">
                          Logo, charte et déclinaisons principales.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Journée de création</th>
                        <td data-label="Prix de départ" className={styles.price}>
                          500 €
                        </td>
                        <td data-label="Ce qui est inclus">
                          Huit heures de travail, quel que soit le type de prestation.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className={styles.note}>
                  Les coûts qui ne sont pas inclus : impression, achat d&apos;images, polices sous
                  licence, frais de déplacement. Ils restent à votre nom ou sont chiffrés à part
                  dans le devis. Les textes et les photos sont fournis par vous, sauf mention
                  contraire.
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
              <p>Un brief clair, un tarif net.</p>
              <p className={styles.ctaText}>
                Dites-moi ce qu&apos;il faut créer, pour qui et pour quand : vous recevez un
                périmètre écrit et un prix de départ, pas une fourchette vague.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Demander un devis <span aria-hidden="true">↗</span>
              </Link>
              <Link
                className="btn-line btn-line--light"
                href={serviceHref("direction-artistique")}
              >
                Voir la direction artistique
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
