import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, realisationPath, serviceHref } from "@/lib/routes";
import styles from "./GuideTendances2027.module.css";

/**
 * Page /guides/tendances-logo-2027.
 *
 * Le sujet logo a été sorti du guide « tendances web design 2027 » : une refonte
 * de site et une refonte de logo ne se décident pas au même endroit. Cette page
 * porte la requête « tendance logo 2027 » et les six refontes analysées.
 */
export const pageMeta = {
  // 34 caractères : le gabarit ajoute « — Sujee Design » et garde le titre sous 52.
  title: "Tendance logo 2027 : ce qui tient",
  description:
    "Tendance logo 2027 : six directions jugées pour une TPE, et six refontes réelles décryptées (KFC, Lacoste, Xerox, Pfizer, Calendly, Apple Music).",
};

export const aeo = {
  question: "Quelle est la tendance logo en 2027 ?",
  answer:
    "Six directions dominent : un signe plus affirmé après dix ans d'aplatissement, le fait main réservé aux supports, un logo pensé avec son mouvement, un système de versions (longue, carrée, monochrome, 48 px minimum), le retour du lettrage dessiné et un signe réellement distinctif. Deux comptent vraiment pour une TPE : le système de versions et la distinction. Le reste est une affaire de style, donc de budget.",
};

export const faqItems = [
  {
    question: "Faut-il suivre la tendance logo 2027 pour une petite entreprise ?",
    answer:
      "Non, pas la tendance en elle-même. Deux directions méritent d'être suivies parce qu'elles règlent des problèmes concrets : le système de versions (logo lisible en icône, en tampon, en enseigne) et la distinction (un signe qui n'appartient qu'à vous). Le reste, fait main, lettrage dessiné, logo animé, dépend de vos supports et de votre budget.",
  },
  {
    question: "Faut-il un logo animé en 2027 ?",
    answer:
      "Seulement si vous produisez de la vidéo ou des formats courts. Un logo animé se conçoit avec son mouvement, ce qui coûte un storyboard et parfois du son. Si votre communication est un site, une carte et une enseigne, cet argent va mieux dans les déclinaisons et dans la lisibilité en petit.",
  },
  {
    question: "Pourquoi le fait main est-il partout si c'est illisible en petit ?",
    answer:
      "Parce qu'il fonctionne sur les supports, pas sur le signe. Un décor dessiné, un lettrage d'affiche, un tampon, une illustration de campagne : oui. Un logo au feutre réduit à 48 px en favicon : non. La règle est simple, le geste appartient à la communication, le signe reste construit.",
  },
  {
    question: "Combien coûte un logo refait dans les règles en 2026 ?",
    answer:
      "Chez nous, 800 € pour un logo avec trois pistes, 1 200 € pour la charte qui va avec, 2 000 € pour l'ensemble, et 2 200 € pour une identité complète avec ses déclinaisons. Le prix suit le nombre de jours, pas la mode : 500 € la journée de travail.",
  },
  {
    question: "Peut-on garder son ancien logo et le moderniser ?",
    answer:
      "Souvent, oui, et c'est ce que font les grandes marques. Lacoste a retravaillé son crocodile et son vert sans changer de nom, Xerox a conservé son wordmark de 2008 en ajoutant un emblème. Avant de remplacer, listez ce que vos clients reconnaissent déjà : ce qui reste coûte moins cher et se comprend plus vite.",
  },
  {
    question: "Un logo généré par IA est-il utilisable ?",
    answer:
      "Techniquement oui, juridiquement c'est plus fragile. Un rapport remis en juillet au Conseil supérieur de la propriété littéraire et artistique estime que ce qu'une IA produit sans apport humain réel relève du domaine public, donc que personne ne peut vraiment le protéger, vous compris. Et un logo que tout le monde peut obtenir ne distingue plus rien.",
  },
];

const SOMMAIRE = [
  { href: "#directions", label: "Les six directions" },
  { href: "#verdict", label: "Le verdict par direction" },
  { href: "#refontes", label: "Six refontes décryptées" },
  { href: "#dater", label: "Ce qui date déjà" },
  { href: "#decider", label: "Comment décider" },
  { href: "#faq", label: "Questions fréquentes" },
  { href: "#sources", label: "Sources" },
];

type Rebrand = {
  brand: string;
  meta: string;
  img: string;
  alt: string;
  text: string;
  proof: string;
  source: string;
  href: string;
};

const REBRANDINGS: Rebrand[] = [
  {
    brand: "KFC : le seau devient la marque",
    meta: "JKR · juin 2026",
    img: "/assets/img/guide/rebrandings-2027/kfc.webp",
    alt: "Comparaison de l'ancienne et de la nouvelle identité KFC : Colonel Sanders et bloc-marque avant, nouvelle version sur fond rouge après.",
    text:
      "Des rayures rouges et blanches, un Colonel, un seau aussi identifiable que les arches d'un concurrent. KFC et JKR n'ont pas réinventé l'identité, ils l'ont concentrée sur le bucket, redessiné et standardisé à l'échelle mondiale, devenu cadre pour les photos produit, les illustrations et les campagnes. Nouvelle famille Kentucky Fried Serif, logo qui n'est plus plat, déploiement Royaume-Uni et Irlande, puis Australie et États-Unis.",
    proof:
      "L'actif déjà reconnu vaut mieux qu'un signe neuf. Le rebranding le plus rentable est souvent un recentrage, pas une rupture.",
    source: "Creapills",
    href: "https://creapills.com/kfc-rebrand-marque-bucketverse-jkr-20260616",
  },
  {
    brand: "Pfizer : l'ADN comme symbole",
    meta: "Team · refonte",
    img: "/assets/img/guide/rebrandings-2027/pfizer.webp",
    alt: "Nouveau logo Pfizer : symbole formé de deux formes courbes bleues évoquant une double hélice d'ADN, suivi du logotype.",
    text:
      "L'agence Team a bâti le nouveau signe sur la double hélice, après des entretiens avec les scientifiques du groupe pharmaceutique. Le symbole ne décrit pas un métier, il raconte une position : passer de suiveur scientifique à meneur.",
    proof:
      "Un symbole peut porter une idée, pas seulement une initiale. C'est exactement ce qui le rend impossible à copier.",
    source: "Team",
    href: "https://team.design/work/pfizer/",
  },
  {
    brand: "Calendly : le produit avant le dessin",
    meta: "Smith & Diction · août 2026",
    img: "/assets/img/guide/rebrandings-2027/calendly.webp",
    alt: "Nouveau logo Calendly : icône carrée bleue avec un C blanc, suivie du logotype Calendly.",
    text:
      "Calendly ne demandait pas un rafraîchissement, la marque voulait signaler un changement de ce qu'elle fait. Smith & Diction a donc commencé par la promesse et le récit produit, avant de toucher au dessin.",
    proof:
      "Un logo ne répare pas un positionnement flou. L'ordre des chantiers décide du résultat, pas l'inverse.",
    source: "Medium, Smith & Diction",
    href: "https://medium.com/smith-diction/branding-calendly-d86116281a52",
  },
  {
    brand: "Xerox : un carré pour dire une fusion",
    meta: "9 juin 2026",
    img: "/assets/img/guide/rebrandings-2027/xerox.webp",
    alt: "Nouveau logo Xerox : emblème carré rouge avec un X blanc, à côté du logotype xerox en minuscules rouges.",
    text:
      "Le wordmark rouge de 2008 est conservé, un emblème carré avec un X blanc s'y ajoute. L'opération suit le rachat de Lexmark, finalisé le 1er juillet 2025 pour 1,5 milliard de dollars, et sert à faire tenir deux fabricants sous un même nom.",
    proof:
      "Quand deux entreprises fusionnent, l'identité doit montrer le rapprochement sans effacer ce que les clients reconnaissent déjà.",
    source: "Logos-World",
    href: "https://logos-world.net/xerox-unveils-new-logo-and-brand-identity/",
  },
  {
    brand: "Apple Music : un logo fabriqué par le son",
    meta: "Octobre 2026",
    img: "/assets/img/guide/rebrandings-2027/applemusic.webp",
    alt: "Nouveau logo Apple Music déformé par une onde, obtenu en faisant passer des ondes sonores dans un bain d'huile.",
    text:
      "Premier rebranding du service depuis 2015, réalisé avec le musicien Fred Again. Le signe n'a pas été dessiné : des ondes sonores ont traversé un bain d'huile et la trace obtenue est devenue le logo. Photographies Apple.",
    proof:
      "À l'ère des images générées en série, le processus physique devient l'argument. On ne vend plus une forme, on vend une preuve.",
    source: "Dezeen",
    href: "https://www.dezeen.com/2026/10/26/apple-music-logo-physically-made-by-sound/",
  },
  {
    brand: "Lacoste : les archives plutôt que la rupture",
    meta: "Commission Studio · avril 2026",
    img: "/assets/img/guide/rebrandings-2027/lacoste.webp",
    alt: "Façade d'une boutique Lacoste à Nice avec l'enseigne et le crocodile, illustration de la nouvelle identité visuelle.",
    text:
      "Premier travail de ce type depuis 2012. Commission Studio a développé des sérifs inspirés des archives de la maison, ajusté le vert au plus près de sa teinte d'origine et retravaillé le crocodile, dont la langue rouge devient plus franche dans certaines expressions.",
    proof:
      "Le patrimoine n'est pas un décor. Bien utilisé, il donne une raison d'être à chaque détail, y compris la couleur d'une langue.",
    source: "FashionNetwork",
    href: "https://fr.fashionnetwork.com/news/Lacoste-se-donne-une-nouvelle-identite-visuelle,1825519.html",
  },
];

const VERDICTS = [
  {
    direction: "Signe amplifié",
    effet: "Plus mémorisable, demande un vrai travail de dessin",
    verdict: "À suivre",
  },
  {
    direction: "Fait main, grain, tampon",
    effet: "Chaleureux, illisible en petit format",
    verdict: "Sur les supports seulement",
  },
  {
    direction: "Logo conçu pour bouger",
    effet: "Utile si vous produisez de la vidéo, coûte un storyboard",
    verdict: "Selon vos canaux",
  },
  {
    direction: "Système de versions",
    effet: "Évite les logos écrasés partout, 48 px minimum pour l'icône",
    verdict: "À faire, sans discussion",
  },
  {
    direction: "Lettrage et empattements",
    effet: "Beaucoup de caractère, risque de perte en petit",
    verdict: "Si le nom est court",
  },
  {
    direction: "Distinctif plutôt que générique",
    effet: "Le seul critère qui décide de la valeur du signe",
    verdict: "À faire, avant tout le reste",
  },
];

const QUESTIONS = [
  {
    q: "Le signe, est-ce qu'il se lit à 48 px ?",
    a: "Ouvrez-le réduit à la taille d'une icône d'onglet, en niveaux de gris. Si un détail disparaît, il ne fait pas partie du logo, seulement de sa présentation.",
  },
  {
    q: "Est-ce qu'il pourrait appartenir à quelqu'un d'autre ?",
    a: "Si un concurrent pouvait poser le même signe sur son site sans que ça choque, ce n'est pas une identité, c'est une forme. C'est le test que rate la plupart des logos générés.",
  },
  {
    q: "Qui l'utilise, et dans quels contextes ?",
    a: "Une enseigne, un tampon, un favicon, un avatar, une broderie, une facture. Chaque contexte réclame une version, et c'est ce système qui évite les logos écrasés qu'on voit partout.",
  },
  {
    q: "Qu'est-ce qu'on garde de l'ancien ?",
    a: "Listez ce que les clients reconnaissent déjà : couleur, forme, nom, typographie. Ce qui reste coûte moins cher et se comprend plus vite que ce qui disparaît.",
  },
];

export function GuideTendancesLogo2027() {
  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Tendance logo <span className={styles.accent}>2027</span> : six
              <br />
              directions, et ce qu&apos;elles
              <br />
              valent vraiment.
            </h1>
            <div className={styles.headMeta}>
              <p className="intro">
                Le logo a sa page. Une refonte de site et une refonte de logo ne se décident
                pas au même endroit : les six directions 2027, six refontes réelles
                décryptées, et ce qui date déjà.
              </p>
              <p className={styles.byline}>
                Par Sujeepan Sabesan · 7 décembre 2026 · 9 min de lecture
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
                <Link href={routes.guideTendances2027}>
                  Tendances web design 2027
                </Link>
              </nav>

              <div className="prose">
                <p className={styles.lead}>
                  Pendant dix ans, les logos se sont aplatis : moins de détails, plus de
                  géométrie, une couleur, un mot. En 2027, le mouvement s&apos;inverse, mais
                  pas par nostalgie. Il s&apos;inverse parce qu&apos;un signe doit tenir dans
                  six endroits différents, et que l&apos;uniformité a fini par ne plus rien
                  distinguer.
                </p>
                <p>
                  Cette page est séparée de{" "}
                  <Link href={routes.guideTendances2027}>
                    notre guide des tendances web design 2027
                  </Link>{" "}
                  pour une raison simple : une refonte de site et une refonte de logo
                  n&apos;engagent pas les mêmes décisions, ni le même budget. Ici, on ne parle
                  que du signe, de ses déclinaisons et de ce qu&apos;il doit raconter.
                </p>
                <p>
                  Méthode : cinq lectures publiées entre octobre et décembre 2026 recoupées,{" "}
                  <a
                    href="https://lareclame.fr/tendances-graphiques-2027-344474"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    La Réclame
                  </a>
                  ,{" "}
                  <a
                    href="https://www.mathieumari.com/actualites/tendances-logo-2027"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Mathieu Mari
                  </a>
                  ,{" "}
                  <a
                    href="https://mohamedfa.com/fr/insights/logo-design-trends-2027"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Mohamed FA
                  </a>
                  ,{" "}
                  <a
                    href="https://codewebbarcelona.com/fr/tendances-design-logo-2027/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code Web Barcelona
                  </a>{" "}
                  et{" "}
                  <a
                    href="https://brandlic.studio/branding-trends-2027/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Brandlic Studio
                  </a>
                  , puis six identités livrées cette année, de KFC à Lacoste. Ce qui suit
                  tranche quand les sources ne disent pas la même chose.
                </p>

                <h2 id="directions">Les six directions de 2027</h2>

                <h3>1. Le signe reprend du poids</h3>
                <p>
                  Après une décennie de logos aplatis, de plus en plus de marques amplifient
                  leurs signes distinctifs au lieu de les épurer. La Réclame le formule
                  crûment : le temps est à des signes plus forts. Concrètement, on arrête de
                  réduire un symbole à un cercle et deux lettres. Pour une TPE, la traduction
                  est simple : un symbole mémorisable vaut mieux qu&apos;un symbole propre.
                  Propre, tout le monde sait faire.
                </p>

                <h3>2. Le geste fait main, mais pas partout</h3>
                <p>
                  Prada a fait dessiner ses décors de Noël au crayon, Dior a commandé un conte
                  animé à Sylvain Chomet. Le fait main n&apos;est plus un supplément d&apos;âme,
                  c&apos;est un argument. Sauf qu&apos;un logo au feutre perd tout en favicon, en
                  tampon et sur une fiche Google. Verdict : le geste appartient aux supports,
                  pas au signe principal.
                </p>

                <h3>3. Le logo se dessine avec son mouvement</h3>
                <p>
                  Une marque se découvre aujourd&apos;hui en vidéo, souvent en trois secondes de
                  scroll. Mohamed FA le note : le logo se conçoit avec sa manière de se
                  construire, de tourner et de se poser. Ça ne veut pas dire animer un logo
                  figé, ça veut dire prévoir les états. Si vous produisez de la vidéo, c&apos;est
                  un livrable à part entière, pas un bonus.
                </p>

                <h3>4. Un système, pas un fichier</h3>
                <p>
                  Version longue pour l&apos;enseigne, version carrée pour l&apos;icône,
                  monochrome pour le tampon et la gravure, et une taille minimale écrite noir
                  sur blanc. Google recommande au moins 48 px pour l&apos;icône d&apos;un site.
                  C&apos;est la partie la moins spectaculaire et la plus rentable du travail :
                  elle évite les logos écrasés qu&apos;on voit sur une fiche d&apos;établissement
                  ou dans un pied de facture.
                </p>

                <h3>5. Le lettrage dessiné revient</h3>
                <p>
                  Les empattements et les lettres dessinées à la main donnent du caractère,
                  surtout dans l&apos;artisanat, la restauration et le conseil. Le risque est
                  mécanique : les déliés fins disparaissent en petit. Si votre nom est long ou
                  si vous imprimez en petit format, restez sur un dessin plus robuste.
                </p>

                <h3>6. Distinctif plutôt que générique</h3>
                <p>
                  Les outils d&apos;IA rendent le logo moyen rapide et gratuit. La conséquence
                  n&apos;est pas que les logos se ressemblent, c&apos;est que le logo
                  interchangeable ne vaut plus rien. La seule question qui reste : est-ce que
                  ce signe pourrait appartenir à quelqu&apos;un d&apos;autre ? Si oui, il ne
                  protège rien. Et côté droit, un rapport remis en juillet au Conseil supérieur
                  de la propriété littéraire et artistique estime que ce qu&apos;une IA produit
                  sans apport humain réel relève du domaine public.
                </p>

                <h2 id="verdict">Le verdict, direction par direction</h2>
                <p>
                  Six directions, six jugements. Le critère n&apos;est pas la beauté, c&apos;est
                  ce que ça change pour une entreprise qui doit vendre avec un budget fini.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>
                      Six directions logo 2027, jugées sur ce qu&apos;elles changent pour une
                      TPE.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Direction</th>
                        <th scope="col">Ce que ça change</th>
                        <th scope="col">Mon verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VERDICTS.map((row) => (
                        <tr key={row.direction}>
                          <th scope="row">{row.direction}</th>
                          <td data-label="Ce que ça change">{row.effet}</td>
                          <td data-label="Mon verdict">{row.verdict}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="refontes">Six refontes récentes, et ce qu&apos;elles prouvent</h2>
                <p>
                  Une tendance se vérifie sur les identités livrées. Voici six refontes
                  documentées en 2026, ce qu&apos;elles ont changé et ce que chacune prouve
                  sur la façon de travailler un logo. Aucune n&apos;est là pour être copiée :
                  elles servent à reconnaître les décisions qui tiennent.
                </p>

                <div className={styles.rebrandGrid}>
                  {REBRANDINGS.map((item) => (
                    <article className={styles.rebrandCard} key={item.brand}>
                      <img
                        className={styles.rebrandImg}
                        src={item.img}
                        alt={item.alt}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className={styles.rebrandBody}>
                        <p className={styles.rebrandMeta}>{item.meta}</p>
                        <h3 className={styles.rebrandTitle}>{item.brand}</h3>
                        <p className={styles.rebrandText}>{item.text}</p>
                        <p className={styles.rebrandProof}>
                          <strong>Ce que ça prouve.</strong> {item.proof}
                        </p>
                        <a
                          className={styles.rebrandSource}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Source : {item.source} ↗
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                <p>
                  Relisez les six : concentrer un actif déjà reconnu, faire porter une idée au
                  symbole, régler le positionnement avant la forme, raconter une fusion,
                  fabriquer une preuve, relire ses archives. Ce sont les mêmes décisions que
                  les six directions, appliquées à des marques qui ont les moyens de faire
                  n&apos;importe quoi. C&apos;est l&apos;ordre dans lequel je travaille un logo.
                </p>
                <p className={styles.note}>
                  Visuels : images de presse publiées par les sources citées, reproduites à
                  titre d&apos;illustration avec leur lien. Droits réservés aux marques et aux
                  agences concernées.
                </p>

                <h2 id="dater">Ce qui date déjà</h2>
                <p>
                  Les dégradés en volume, les ombres portées, les monogrammes interchangeables
                  et les logos générés sans retouche. Ce qui tient : un signe lisible à 24 px,
                  une version monochrome, et une règle de respiration écrite pour que le logo
                  ne soit jamais collé au bord ni noyé dans un visuel.
                </p>
                <p>
                  Une nuance importante : ce n&apos;est pas le style qui date un logo, c&apos;est
                  son absence de raison. Un logo très simple peut sembler vide, un logo très
                  dessiné peut sembler bavard. Ce qui vieillit mal, c&apos;est le signe qui
                  imite une mode sans rien dire de l&apos;entreprise.
                </p>

                <h2 id="decider">Comment décider pour votre logo</h2>
                <p>Quatre questions suffisent, dans cet ordre.</p>
                <ol>
                  {QUESTIONS.map((item) => (
                    <li key={item.q}>
                      <strong>{item.q}</strong> {item.a}
                    </li>
                  ))}
                </ol>
                <p>
                  Ensuite, on chiffre. Chez nous, un logo avec trois pistes coûte 800 €, la
                  charte qui va avec 1 200 €, l&apos;ensemble 2 000 €, et une identité complète
                  2 200 €. Ces repères viennent de la{" "}
                  <Link href={routes.guidePrixLogo}>grille du prix d&apos;un logo</Link> et du{" "}
                  <Link href={routes.guidePrixIdentite}>prix d&apos;une identité visuelle</Link>
                  , pas d&apos;une moyenne d&apos;agence. Pour tester ce que vous avez
                  aujourd&apos;hui :{" "}
                  <Link href={routes.testerSonLogo}>
                    le test de lisibilité de votre logo
                  </Link>
                  , ou{" "}
                  <Link href={realisationPath("logofolio")}>les logos du studio</Link>. Et si
                  le sujet déborde sur le site, c&apos;est{" "}
                  <Link href={routes.guideTendances2027}>
                    le guide des tendances web design 2027
                  </Link>{" "}
                  qu&apos;il faut lire, pas cette page.
                </p>

                <Faq items={faqItems} />

                <div className={styles.sources}>
                  <h2 id="sources">Sources et méthode</h2>
                  <ul>
                    <li>
                      <a
                        href="https://lareclame.fr/tendances-graphiques-2027-344474"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        La Réclame, « Les tendances graphiques de 2027 », 3 décembre 2026
                      </a>
                      .
                    </li>
                    <li>
                      <a
                        href="https://www.mathieumari.com/actualites/tendances-logo-2027"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Mathieu Mari, « Tendances logo 2027 : ce qui va dater, ce qui va durer »,
                        18 novembre 2026
                      </a>
                      .
                    </li>
                    <li>
                      <a
                        href="https://mohamedfa.com/fr/insights/logo-design-trends-2027"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Mohamed FA, « Tendances du design de logo en 2027 », 26 novembre 2026
                      </a>
                      .
                    </li>
                    <li>
                      <a
                        href="https://codewebbarcelona.com/fr/tendances-design-logo-2027/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Code Web Barcelona, « Tendances du design de logo en 2027 », 8 octobre
                        2026
                      </a>
                      .
                    </li>
                    <li>
                      <a
                        href="https://brandlic.studio/branding-trends-2027/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Brandlic Studio, « Branding trends 2027 »
                      </a>
                      .
                    </li>
                    <li>
                      Refontes citées : KFC par JKR (juin 2026, via Creapills), Pfizer par Team,
                      Calendly par Smith &amp; Diction (août 2026, via Medium), Xerox (9 juin 2026,
                      via Logos-World), Apple Music avec Fred Again (octobre 2026, via Dezeen) et
                      Lacoste par Commission Studio (avril 2026, via FashionNetwork). Chaque
                      carte renvoie à sa source.
                    </li>
                  </ul>
                  <p className={styles.note}>
                    Les tendances citées sont des signaux observés à la date de publication, pas
                    des prédictions. Les visuels restent la propriété de leurs auteurs, crédités
                    sous chaque carte, et sont retirés sur simple demande.
                  </p>
                </div>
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
              <p>Un logo qui tient dix ans, pas une saison.</p>
              <p className={styles.ctaText}>
                Décrivez votre activité en trois lignes : je vous dis ce qui relève d&apos;un
                logo, ce qui demande une identité complète, et ce que ça change côté budget.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Décrire mon projet <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={serviceHref("identite-de-marque")}>
                Voir l&apos;offre identité
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
