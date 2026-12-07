import type { ReactNode } from "react";
import Link from "next/link";
import Faq from "@/components/Faq";
import { GuideVideo } from "./GuideVideo";
import { routes, realisationPath, serviceHref } from "@/lib/routes";
import styles from "./GuideTendances2027.module.css";

export const pageMeta = {
  // 40 caractères : le gabarit ajoute « — Sujee Design » et garde le titre sous 62.
  // Titre réorienté le 7 déc. 2026 sur « tendance logo 2027 » (position 7,3, zéro clic)
  // sans perdre le cluster « design graphique 2027 » qui porte les impressions.
  title: "Tendances 2027 : logo et design graphique",
  description:
    "Tendance logo 2027, typographies, couleurs, mise en page : six directions logo et huit signaux de design, triés pour une TPE, sources à l'appui.",
};

/**
 * Réponse courte servie en haut de page (bloc « En bref ») et première entrée
 * du `FAQPage`. Elle ne fait que résumer la section « Ce qu'on garde » : ne
 * jamais y introduire un chiffre ou une promesse absente du texte plus bas.
 */
export const aeo = {
  question: "Quelles tendances retenir en web design et design graphique en 2027 ?",
  answer:
    "Huit signaux dominent : une seule police à très grande échelle, une couleur d'accent franche, une mise en page éditoriale, un mode sombre pensé comme un système, un motion discret, la 3D réservée aux projets qui la justifient, l'IA dans la production et une preuve humaine visible. Trois sont rentables pour une PME : la typographie, la couleur et la vitesse.",
};

export const faqItems = [
  {
    question: "Quelle est la tendance logo en 2027 ?",
    answer:
      "Six directions dominent : un signe plus affirmé, le fait main réservé aux supports, un logo pensé avec son mouvement, un système de versions (longue, carrée, monochrome, 48 px minimum), le retour du lettrage dessiné et un signe réellement distinctif. Les deux qui comptent pour une TPE sont le système de versions et la distinction : le reste est une affaire de style.",
  },
  {
    question: "Faut-il refaire son site en 2027 ?",
    answer:
      "Non, pas par principe. Un site lisible, rapide et à jour sur le fond vaut mieux qu'un site refait pour suivre une mode. Refaites-le si le vôtre ne convertit plus, s'il est lent sur mobile ou si votre offre a changé.",
  },
  {
    question: "Une seule police suffit-elle pour un site de PME ?",
    answer:
      "Oui, dans la majorité des cas. Une famille variable bien choisie couvre le titre, le texte et les libellés, avec un fichier plus léger que deux familles. La hiérarchie se construit alors sur la taille, la graisse et l'espace, pas sur l'accumulation de polices.",
  },
  {
    question: "Le mode sombre est-il obligatoire ?",
    answer:
      "Non. Il devient pertinent quand le site est un outil consulté longtemps, le soir, ou quand la marque assume une identité sombre. Sur un site vitrine, il coûte un thème de plus à dessiner et à tester. À faire seulement si le produit le justifie.",
  },
  {
    question: "Combien coûte la mise à niveau d'un site existant ?",
    answer:
      "Chez nous, une refonte complète tourne autour de 1 900 € en moyenne, pour 3,5 à 5,5 jours de travail. Une remise à niveau typographique, couleur et performance se compte en jours. Une refonte avec design system se compte en semaines. Le devis doit distinguer les deux.",
  },
  {
    question: "La 3D et le WebGL sont-ils rentables pour une PME ?",
    answer:
      "Rarement en tant que décor. Ils deviennent rentables quand l'objet 3D aide à comprendre ou à configurer un produit, comme un meuble, une voiture ou une machine. Sinon, une bonne photo et une page rapide rapportent davantage.",
  },
  {
    question: "Les contenus aidés par l'IA sont-ils pénalisés par Google ?",
    answer:
      "Pas en tant que tels. Google évalue l'utilité et la fiabilité d'une page, pas la méthode de production. Un texte généré sans vérification, sans exemple et sans relecture se classe mal parce qu'il n'apporte rien, pas parce qu'il est généré.",
  },
];

const SOMMAIRE = [
  { href: "#typographie", label: "1. Une seule police" },
  { href: "#couleur", label: "2. La couleur signal" },
  { href: "#editorial", label: "3. La page éditoriale" },
  { href: "#sombre", label: "4. Le sombre systémique" },
  { href: "#motion", label: "5. Le motion utile" },
  { href: "#trois-d", label: "6. La 3D au devis" },
  { href: "#ia", label: "7. L’IA dans le process" },
  { href: "#preuve", label: "8. La preuve humaine" },
  { href: "#logo", label: "Tendance logo 2027" },
  { href: "#rebrandings", label: "Six refontes 2026" },
  { href: "#chiffres", label: "Les chiffres" },
  { href: "#ignorer", label: "Ce qu’on ignore" },
  { href: "#decider", label: "Comment décider" },
  { href: "#garder", label: "Ce qu’on garde" },
  { href: "#faq", label: "Questions" },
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

function Figure({
  src,
  width,
  height,
  alt,
  caption,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: ReactNode;
}) {
  return (
    <figure className={styles.figure}>
      <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function GuideTendances2027() {
  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Tendances web design
              <br />
              et design graphique <span className={styles.accent}>2027</span> : huit
              <br />
              signaux, pas une liste de styles.
            </h1>
            <div className={styles.headMeta}>
              <p className="intro">
                La tendance graphique 2027 vue depuis les sites qui tournent vraiment : ce
                que les références font déjà, ce que ça coûte, et ce qu&apos;il vaut mieux
                ignorer quand on tient un budget.
              </p>
              <p className={styles.byline}>
                Par Sujeepan Sabesan · 10 novembre 2026, mis à jour le 7 décembre 2026 · 18
                min de lecture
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
                  Chaque automne, la même liste revient. Interfaces liquides, couleurs
                  impossibles, animations partout. On la lit, on la trouve belle, on
                  l&apos;oublie, et le site reste celui de 2023.
                </p>
                <p>
                  Cette année, on a changé de méthode. Plutôt que de compiler des captures
                  spectaculaires, on est parti de ce que les sites de référence font
                  réellement, puis on a filtré avec une seule question : qu&apos;est-ce que
                  ça change pour une PME, un commerce ou un indépendant qui doit vendre ?
                </p>
                <p>
                  Trois sources : l&apos;étude typographique de Muzli sur 2 190 sites
                  publiée en octobre 2026, les projets repérés dans Muzli Picks, Awwwards et
                  Behance en 2025 et 2026, et les chiffres de nos propres chantiers. Pour chaque
                  tendance : le signal, l&apos;exemple, le coût, et le moment où il faut
                  s&apos;arrêter.
                </p>
                <p>
                  Une précision de vocabulaire, parce qu&apos;elle change les décisions. Le
                  web design décide de la page : grille, hiérarchie, vitesse de lecture. Le
                  design graphique décide du signe : logo, couleur, typographie. En 2027, les
                  deux se rejoignent, et c&apos;est tant mieux : un site qui change de style
                  sans toucher au logo se voit tout de suite.
                </p>
                <p>
                  Et si vous voulez voir ce que ces choix deviennent sur un vrai projet,{" "}
                  <Link href={routes.services}>
                    le détail des prestations et du périmètre écrit
                  </Link>{" "}
                  expose ce qui est inclus, le déroulé et les livrables, métier par métier.
                </p>

                <div className={styles.tldr}>
                  <p className={styles.tldrTitle}>L&apos;essentiel en six points</p>
                  <ul>
                    <li>
                      <a href="#typographie">Une seule police</a> bien choisie bat trois
                      familles mal assorties. 60 % des sites étudiés par Muzli n&apos;en
                      utilisent qu&apos;une.
                    </li>
                    <li>
                      <a href="#couleur">La couleur revient</a>, mais comme signal : un
                      accent fort, quatre neutres, des règles écrites.
                    </li>
                    <li>
                      <a href="#editorial">La mise en page redevient éditoriale</a> : grille
                      visible, filets, notes, hiérarchie. Moins de cartes, plus de structure.
                    </li>
                    <li>
                      <a href="#sombre">Le mode sombre</a> n&apos;est pas un thème de plus,
                      c&apos;est un système de tokens à tenir.
                    </li>
                    <li>
                      <a href="#trois-d">HTML in Canvas</a> est le vrai changement technique
                      de 2027 : des interfaces vivantes dans une scène 3D.
                    </li>
                    <li>
                      <a href="#preuve">L&apos;uniformisation est mesurée</a> : une paire de
                      sites quasi identiques sur 200 en 2025-2026, contre 1 sur 1 100 en
                      2021. La preuve humaine devient l&apos;avantage.
                    </li>
                  </ul>
                </div>

                <Figure
                  src="/assets/img/guides/tendances-2027-ouverture.webp"
                  width={1600}
                  height={900}
                  alt="Couverture du guide : le millésime 2027 en très grand, le titre « Tendances web design, passées au filtre du réel », et trois captures de sites réels en fenêtres de navigateur : Neue Academy, Tuccio Studio et SOKOGROUP."
                  caption="Huit signaux, ramenés à ce qu'un site doit vraiment faire : comprendre, rassurer, convertir."
                />

                <p>
                  Huit tendances, trois de moins que la plupart des listes, et une seule
                  règle : une tendance qui ne se voit pas dans le budget ni dans les chiffres
                  n&apos;est pas une tendance, c&apos;est un goût personnel.
                </p>

                <h2 id="typographie">1. Une seule police, mais une échelle qui prend la page</h2>
                <p>
                  Le signal est net. Sur 2 190 sites repérés dans 24 galeries de design, 60 %
                  n&apos;utilisent qu&apos;une seule famille pour le titre et le corps.
                  Inter apparaît sur 13 % de l&apos;ensemble, et sur 24 % des sites Framer,
                  où c&apos;est simplement le réglage par défaut. Aucune autre police
                  n&apos;atteint 5 %. Et 23 % des sites ajoutent une chasse fixe pour les
                  libellés, sans compter une deuxième famille de texte.
                </p>
                <p>
                  La hiérarchie ne vient donc plus du contraste entre deux familles. Elle
                  vient de l&apos;échelle, de la graisse et de l&apos;espace. Le titre médian
                  mesuré est de 64 px pour un corps de 16 px, avec un interligne de 1,4 à 1,5.
                  Un titre trois à quatre fois plus gros que le texte, voilà la vraie
                  tendance. Pas la troisième police.
                </p>
                <GuideVideo
                  src="/assets/img/guides/muzli/namma.mp4"
                  webm="/assets/img/guides/muzli/namma.webm"
                  poster="/assets/img/guides/muzli/namma-poster.webp"
                  width={960}
                  height={600}
                  alt="Page d'accueil de Studio Namma : phrase manifeste en très grandes capitales noires, interrompue par un carrousel de projets colorés."
                  caption={<>Projet : <strong>Studio Namma</strong>, agence de design à Paris. Une famille display à l&apos;échelle monumentale, un mono réservé aux libellés.<br />
                  <a href="https://jasminegunarto.com/" target="_blank" rel="noopener noreferrer">Voir le site</a> · Repéré dans <a href="https://muz.li/blog/the-best-creative-websites-of-the-month-april-2026/" target="_blank" rel="noopener noreferrer">Muzli Picks</a>.</>}
                />

                <p>
                  Exemple de ce que ça produit :{" "}
                  <a
                    href="https://www.awwwards.com/sites/bleibtgleich26"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    bleibtgleich&apos;26
                  </a>
                  , un portfolio qui tient toute sa personnalité sur une typographie
                  expressive, du mouvement et une grille éditoriale, sans multiplier les
                  effets.
                </p>
                <p>
                  Ce que ça change pour vous : un seul fichier de police à charger, donc une
                  page plus légère, et une cohérence qui tient sur le site, la newsletter et
                  les documents commerciaux. Une famille variable bien choisie couvre le
                  titre, le texte et les libellés.
                </p>
                <p>
                  Le coût : rien si la décision est prise à la maquette. Un à deux jours si
                  on reprend un site existant, parce qu&apos;il faut reconstruire
                  l&apos;échelle typographique et vérifier chaque rupture sur mobile.
                </p>
                <p>
                  À éviter : prendre une police d&apos;affichage pour le corps de texte, et
                  garder trois familles « par sécurité ». C&apos;est exactement ce qui donne
                  l&apos;impression d&apos;un site assemblé plutôt que dessiné.
                </p>

                <h2 id="couleur">2. La couleur redevient un signal</h2>
                <p>
                  Après dix ans de sable, de taupe et de vert sauge, les couleurs saturées
                  reviennent. Pas en fond plein écran partout : en accent. Un bouton, un
                  filet, un chiffre clé, une section. La différence avec la période
                  précédente, c&apos;est que la couleur est désormais traitée comme une
                  donnée du système, pas comme une décoration.
                </p>
                <p>
                  Un bon exemple de tenue :{" "}
                  <a
                    href="https://davincis.digital/rbyba/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Red Blue Yellow Black Again
                  </a>
                  , construit sur les primaires, la géométrie et une grille stricte. Trois
                  couleurs, zéro ambiguïté, une identité immédiatement reconnaissable.
                </p>

                <GuideVideo
                  src="/assets/img/guides/muzli/mechanik.mp4"
                  webm="/assets/img/guides/muzli/mechanik.webm"
                  poster="/assets/img/guides/muzli/mechanik-poster.webp"
                  width={960}
                  height={600}
                  alt="Spécimen GT Mechanik de Grilli Type : grand mot MCNK en magenta, modules vert menthe, cercles jaunes et lignes techniques sur fond blanc."
                  caption={<>Autre registre : <strong>GT Mechanik</strong>, spécimen de la fonderie <strong>Grilli Type</strong>. Trois aplats francs, une grille technique, zéro dégradé.<br />
                  <a href="https://gt-mechanik.com/" target="_blank" rel="noopener noreferrer">Voir le projet</a> · Repéré dans <a href="https://muz.li/blog/the-best-creative-websites-of-the-month-april-2026/" target="_blank" rel="noopener noreferrer">Muzli Picks</a>.</>}
                />
                <p>
                  Ce que ça change : une dominante, un accent, deux neutres, des règles
                  écrites. Le reste est du décor. Une couleur qui échoue au contraste
                  n&apos;est pas une bonne couleur, même si elle est à la mode : 4,5:1
                  minimum pour le texte courant, 3:1 pour les grands titres.
                </p>
                <p>
                  Le coût est presque nul en production. Le vrai coût, c&apos;est la
                  décision : un atelier d&apos;une heure pour choisir, puis des{" "}
                  <Link href={routes.testContraste}>
                    tests de contraste WCAG sur chaque association
                  </Link>
                  . C&apos;est le chantier le plus rentable
                  de la liste avec la typographie.
                </p>
                <p>
                  À éviter : l&apos;accent partout, les palettes de douze couleurs
                  « pour être libre », et le texte gris clair sur fond blanc qui a l&apos;air
                  élégant sur un écran de studio et illisible en plein soleil.
                </p>

                <h2 id="editorial">3. La page redevient éditoriale</h2>
                <p>
                  Les meilleurs sites de 2026 ressemblent de plus en plus à des magazines et
                  de moins en moins à des tableaux de bord. Grille visible, filets, notes de
                  marge, compositions asymétriques, images qui prennent toute la largeur. Le
                  contenu redevient le design.
                </p>
                <p>
                  Deux exemples chez les studios qui gagnent régulièrement :{" "}
                  <a
                    href="https://www.awwwards.com/sites/cominvi"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CoMinVi
                  </a>{" "}
                  et{" "}
                  <a
                    href="https://www.awwwards.com/sites/era-residence"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ERA Residence
                  </a>
                  . Le premier alterne paysage industriel et données, le second joue sur des
                  arcs et des couches d&apos;images. Dans les deux cas, la structure raconte
                  quelque chose avant même qu&apos;on lise.
                </p>
                <GuideVideo
                  src="/assets/img/guides/muzli/obys.mp4"
                  webm="/assets/img/guides/muzli/obys.webm"
                  poster="/assets/img/guides/muzli/obys-poster.webp"
                  width={960}
                  height={600}
                  alt="Page d'accueil d'Obys : panneau blanc posé sur une photo de feuillage floue, logo en haut à gauche, colonne de vignettes encadrée de parenthèses et notes en petits corps."
                  caption={<>Projet : <strong>Obys</strong>, agence de design. Grille, notes de marge, vignettes et parenthèses : la page se lit comme une double page.<br />
                  <a href="https://obys.agency/" target="_blank" rel="noopener noreferrer">Voir le site</a> · Repéré dans <a href="https://muz.li/blog/the-best-creative-websites-of-the-month-april-2026/" target="_blank" rel="noopener noreferrer">Muzli Picks</a>.</>}
                />

                <p>
                  Ce que ça change pour une PME : arrêter de tout mettre dans des cartes
                  arrondies de la même taille. Un titre, un paragraphe, un chiffre et une
                  image n&apos;ont pas le même poids. La page doit le montrer. C&apos;est
                  exactement le travail de la{" "}
                  <Link href={serviceHref("direction-artistique")}>
                    direction artistique d&apos;un site
                  </Link>{" "}
                  : décider la hiérarchie et la grille avant qu&apos;une ligne de code soit
                  écrite.
                </p>
                <p>
                  Le coût : du temps de maquette, pas de développement supplémentaire. La
                  difficulté est le mobile, où une grille asymétrique doit se réordonner
                  proprement au lieu de simplement s&apos;empiler.
                </p>
                <p>
                  À éviter : l&apos;éditorial simulé. Grosses citations vides, faux
                  surtitres, photos d&apos;illustration sans lien avec le propos. La forme ne
                  sauve pas un contenu creux.
                </p>

                <h2 id="sombre">4. Le sombre n&apos;est plus un thème, c&apos;est un système</h2>
                <p>
                  Les outils que les designers utilisent tous les jours, Linear, Raycast,
                  Arc, Warp, ont installé le dark-first comme standard de qualité perçue. Ce
                  n&apos;est pas une question de goût : c&apos;est une manière de traiter la
                  profondeur.
                </p>
                <p>
                  La méthode qui tient : quatre niveaux de surface, une élévation obtenue par
                  la luminance (5 à 8 % de clarté par palier) et non par des ombres, des
                  tokens sémantiques plutôt que des couleurs codées en dur, un texte
                  off-white entre #E0E0E0 et #F0F0F0, jamais du blanc pur sur du noir pur.
                </p>
                <GuideVideo
                  src="/assets/img/guides/muzli/looper.mp4"
                  webm="/assets/img/guides/muzli/looper.webm"
                  poster="/assets/img/guides/muzli/looper-poster.webp"
                  width={960}
                  height={600}
                  alt="Visuel du projet Looper par basement.studio : silhouette casquée à visière lumineuse entourée d'écrans cathodiques, néons rouges et orange sur fond noir."
                  caption={<>Projet : <strong>Looper</strong> par <strong>basement.studio</strong>. Noir profond, néons et 3D traités comme un système, pas comme un filtre.<br />
                  <a href="https://looper.basement.studio/" target="_blank" rel="noopener noreferrer">Voir le projet</a> · Repéré dans <a href="https://muz.li/blog/the-best-creative-websites-of-the-month-april-2026/" target="_blank" rel="noopener noreferrer">Muzli Picks</a>.</>}
                />

                <p>
                  Ce que ça change : le mode sombre n&apos;est pas un deuxième site. C&apos;est
                  un thème de plus dans le même système. Si vos couleurs sont définies par
                  leur rôle (fond, surface, texte, accent, bordure) et non par leur valeur,
                  le thème se déduit.
                </p>
                <p>
                  Le coût : un thème à dessiner, à tester et à maintenir. Comptez une à deux
                  journées sur un site vitrine, davantage sur une boutique où les visuels
                  produits doivent rester fidèles.
                </p>
                <p>
                  À éviter : inverser les couleurs à la fin du projet et appeler ça un mode
                  sombre. Et le dark par défaut sur un site de contenu lu en journée : il
                  n&apos;apporte rien et fatigue.
                </p>

                <h2 id="motion">5. Le motion redevient de la mise en scène</h2>
                <p>
                  Après des années d&apos;animations d&apos;entrée sur chaque section, le
                  mouvement se concentre. Une ouverture orchestrée, deux ou trois scènes
                  liées au scroll, des transitions qui expliquent un changement d&apos;état.
                  Le reste disparaît.
                </p>
                <p>
                  Le cas le plus lisible reste{" "}
                  <a
                    href="https://www.awwwards.com/sites/anime-js"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Anime.js
                  </a>
                  : une machine tridimensionnelle qui se démonte en schémas, puis en
                  démonstrations. L&apos;animation sert la démonstration du produit. Elle ne
                  décore pas.
                </p>

                <GuideVideo
                  src="/assets/img/guides/muzli/anime.mp4"
                  webm="/assets/img/guides/muzli/anime.webm"
                  poster="/assets/img/guides/muzli/anime-poster.webp"
                  width={960}
                  height={500}
                  alt="Page d'accueil d'Anime.js : titre blanc sur fond anthracite et grand cadran circulaire néon, vert, rouge et orange."
                  caption={<>Projet : <strong>Anime.js</strong> par Julian Garnier. Une bibliothèque réduite à une idée : déplacer les choses avec précision. Le cadran ne décore pas, il démontre.<br />
                  <a href="https://animejs.com/" target="_blank" rel="noopener noreferrer">Voir le site</a> · Repéré via Awwwards.</>}
                />
                <p>
                  Ce que ça change : la question n&apos;est plus « quelle animation ? » mais
                  « quel moment mérite d&apos;être mis en scène ? ». Un changement de
                  chapitre, une confirmation d&apos;ajout au panier, une ouverture de fiche
                  produit. Trois moments, pas trente.
                </p>
                <p>
                  Le coût : deux à cinq jours de développement pour une ouverture et deux
                  scènes propres, avec une bibliothèque comme GSAP et un seul écouteur de
                  scroll. Et une ligne de CSS pour respecter{" "}
                  <code>prefers-reduced-motion</code>, ce qui protège les personnes sensibles
                  au mouvement.
                </p>
                <p>
                  À éviter : le scroll-jacking, les contenus qui n&apos;apparaissent
                  qu&apos;après une seconde d&apos;attente, et les animations qui font croire
                  à un site lent parce qu&apos;elles le rendent lent.
                </p>

                <h2 id="trois-d">6. La 3D sort du bonus et entre au devis</h2>
                <p>
                  Deux changements techniques rendent la 3D sérieuse en 2026. D&apos;abord,
                  WebGPU est devenu le moteur par défaut de three.js : on parle désormais
                  d&apos;un million de particules en temps réel sur un téléphone, ou
                  d&apos;une scène complète en 6 Mo, moins qu&apos;une vidéo de hero.
                </p>
                <p>
                  Ensuite, et c&apos;est le vrai basculement : Chrome sait peindre du HTML
                  vivant dans le canvas. L&apos;origin trial a démarré avec Chrome 148 et a
                  été prolongé jusqu&apos;à Chrome 160 en septembre 2026, avec le support de
                  three.js depuis avril. Concrètement, un bouton posé sur un objet 3D reste
                  un bouton : cliquable, sélectionnable, lisible par un lecteur d&apos;écran,
                  indexable.
                </p>
                <p>
                  Ce que ça change : la vitrine d&apos;un produit peut faire tourner le vrai
                  produit. Un configurateur peut être une scène, pas une suite de formulaires.
                  Un effet peut s&apos;appliquer à un vrai titre sans le transformer en image,
                  donc sans perdre le référencement.
                </p>
                <GuideVideo
                  src="/assets/img/guides/muzli/unknown.mp4"
                  webm="/assets/img/guides/muzli/unknown.webm"
                  poster="/assets/img/guides/muzli/unknown-poster.webp"
                  width={960}
                  height={600}
                  alt="Page d'accueil de l'agence THE UNKNOWN : titre blanc sur une sphère lumineuse, vague 3D cyan et paysage montagneux dans un dégradé rose et violet."
                  caption={<>Projet : <strong>THE UNKNOWN</strong>, agence de Montréal. Une scène 3D en ouverture, un titre qui reste du texte.<br />
                  <a href="https://theunknown.tv/en" target="_blank" rel="noopener noreferrer">Voir le site</a> · Repéré dans <a href="https://muz.li/blog/the-best-creative-websites-of-the-month-april-2026/" target="_blank" rel="noopener noreferrer">Muzli Picks</a>.</>}
                />

                <p>
                  Le coût, lui, n&apos;a pas baissé : assets 3D, intégration, recette sur
                  mobile. Comptez plusieurs jours de production, et un budget de performance à
                  tenir. C&apos;est rentable quand la 3D aide à comprendre ou à configurer,
                  pas quand elle sert de fond.
                </p>
                <p>
                  À éviter : la 3D sur le chemin critique, c&apos;est-à-dire avant que le
                  visiteur puisse lire votre offre. Et la 3D pour une PME dont le produit
                  n&apos;a rien à montrer en volume.
                </p>

                <h2 id="ia">7. L&apos;IA déplace le coût, pas la décision</h2>
                <p>
                  En 2026, l&apos;IA servait surtout à produire une image ou un texte. En
                  2027, elle s&apos;installe plus tôt : exploration de directions, variantes
                  de mise en page, génération de composants, contrôle de contraste, premières
                  versions de contenu.
                </p>
                <p>
                  Les chiffres commencent à être publiés. Muzli a fait tourner les mêmes trois
                  briefs sur deux modèles concurrents en octobre 2026 : 17, 8 et 11 minutes
                  pour le second, 1,88 $ au total, contre 81 minutes pour le premier sur le
                  seul site vitrine. Leur conclusion est la bonne : on ne payait pas le
                  process, on payait le coût de l&apos;erreur. Quand une exploration coûte
                  moins d&apos;un euro, on en demande trois au lieu d&apos;une.
                </p>

                <Figure
                  src="/assets/img/guides/muzli/diamond-ring.webp"
                  width={1200}
                  height={1200}
                  alt="Schéma : un petit diamant posé sur une boucle de sept étapes numérotées, cadrer, générer, choisir, construire, lancer, mesurer, apprendre, avec le goût au centre."
                  caption={<>Schéma : d&apos;après <strong>« The Diamond Ring »</strong> de Muzli (octobre 2026). Redessiné en français : le tunnel devient une boucle de sept étapes, et le goût reste au centre.<br />
                  <a href="https://muz.li/blog/design-process-vs-ai-workflow/" target="_blank" rel="noopener noreferrer">Lire l&apos;étude</a> · Repéré dans Muzli.</>}
                />
                <p>
                  Ce que ça change pour un studio ou une PME : le brief devient le livrable
                  clé. Une IA exécute vite ce qu&apos;on décrit bien. Elle ne choisit pas la
                  stratégie, ne connaît pas votre client et ne voit pas ce qui manque.
                </p>
                <p>
                  Le coût : un abonnement, du temps de brief et surtout du temps de recette.
                  La relecture humaine n&apos;est pas optionnelle, c&apos;est le seul endroit
                  où se joue la qualité.
                </p>
                <p>
                  À éviter : publier sans relire, générer vingt variantes sans critère de
                  choix, et automatiser la relation client. Un chatbot qui répond « je vous
                  invite à nous contacter » à une question de prix ne fait pas gagner du
                  temps, il perd un prospect.
                </p>

                <h2 id="preuve">8. La preuve humaine devient le différenciateur</h2>
                <p>
                  L&apos;uniformisation n&apos;est pas une impression. Muzli a comparé 6 346
                  projets de 2015 à 2026 : la probabilité de tomber sur deux sites quasi
                  identiques dans la même année est passée d&apos;une paire sur 1 100 en 2021
                  à une sur 200 en 2025-2026. Le feed s&apos;est aussi resserré : plus de la
                  moitié des projets sont des sites, contre un sur neuf en 2015.
                </p>
                <p>
                  La cause n&apos;est pas un manque d&apos;idées. C&apos;est que tout le monde
                  regarde les mêmes galeries, utilise les mêmes composants et part des mêmes
                  modèles. La réponse logique est donc ailleurs : dans ce qui ne se copie pas.
                </p>
                <p>
                  Une photo prise dans l&apos;atelier, une main au travail, une matière, une
                  voix, un détail de quartier. Ce que les sites générés ne peuvent pas
                  produire. Pour un artisan, un commerce ou un indépendant, c&apos;est souvent
                  la piste la plus rentable de la liste, et la moins chère.
                </p>
                <GuideVideo
                  src="/assets/img/guides/muzli/loli.mp4"
                  webm="/assets/img/guides/muzli/loli.webm"
                  poster="/assets/img/guides/muzli/loli-poster.webp"
                  width={960}
                  height={600}
                  alt="Page d'accueil du portfolio de Loli Laboureau : collage avec portrait noir et blanc, téléphone-banane jaune, bloc typographique bleu et affiche pastel."
                  caption={<>Projet : <strong>Loli Laboureau</strong>. Photo, collage, typographie rétro : une voix qu&apos;aucun modèle ne produit à l&apos;identique.<br />
                  <a href="https://www.lolilaboureau.com/" target="_blank" rel="noopener noreferrer">Voir le site</a> · Repéré dans <a href="https://muz.li/blog/the-best-creative-websites-of-the-month-april-2026/" target="_blank" rel="noopener noreferrer">Muzli Picks</a>.</>}
                />

                <p>
                  Le coût : une demi-journée de photo ou de vidéo, parfois zéro si vous avez
                  déjà des images de terrain. Aucun développement.
                </p>
                <p>
                  À éviter : simuler l&apos;authenticité. Faux grain, fausse écriture
                  manuscrite, photos « spontanées » achetées en banque d&apos;images. Le
                  résultat est exactement l&apos;inverse de l&apos;effet recherché.
                </p>

                <h2 id="logo">Tendance logo 2027 : six directions, et ce qu&apos;elles valent</h2>
                <p>
                  Trois lectures du sujet ont paru ces dernières semaines : le panel de{" "}
                  <em>La Réclame</em> du 3 décembre, l&apos;analyse de Mathieu Mari du 18
                  novembre et celle de Mohamed FA du 26 novembre. Elles ne disent pas la même
                  chose, et c&apos;est justement ce qui est utile. Voici ce qui remonte, avec mon
                  avis pour une entreprise qui ne change pas de logo tous les deux ans.
                </p>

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
                      <tr>
                        <th scope="row">Signe amplifié</th>
                        <td data-label="Ce que ça change">
                          Plus mémorisable, demande un vrai travail de dessin
                        </td>
                        <td data-label="Mon verdict">À suivre</td>
                      </tr>
                      <tr>
                        <th scope="row">Fait main, grain, tampon</th>
                        <td data-label="Ce que ça change">
                          Chaleureux, illisible en petit format
                        </td>
                        <td data-label="Mon verdict">Sur les supports seulement</td>
                      </tr>
                      <tr>
                        <th scope="row">Logo conçu pour bouger</th>
                        <td data-label="Ce que ça change">
                          Utile si vous produisez de la vidéo, coûte un storyboard
                        </td>
                        <td data-label="Mon verdict">Selon vos canaux</td>
                      </tr>
                      <tr>
                        <th scope="row">Système de versions</th>
                        <td data-label="Ce que ça change">
                          Évite les logos écrasés partout, 48 px minimum pour l&apos;icône
                        </td>
                        <td data-label="Mon verdict">À faire, sans discussion</td>
                      </tr>
                      <tr>
                        <th scope="row">Lettrage et empattements</th>
                        <td data-label="Ce que ça change">
                          Beaucoup de caractère, risque de perte en petit
                        </td>
                        <td data-label="Mon verdict">Si le nom est court</td>
                      </tr>
                      <tr>
                        <th scope="row">Distinctif plutôt que générique</th>
                        <td data-label="Ce que ça change">
                          Le seul critère qui décide de la valeur du signe
                        </td>
                        <td data-label="Mon verdict">À faire, avant tout le reste</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p>
                  Ce qui date déjà : les dégradés en volume, les ombres portées, les monogrammes
                  interchangeables et les logos générés sans retouche. Ce qui tient : un signe
                  lisible à 24 px, une version monochrome, et une règle de respiration écrite
                  pour que le logo ne soit jamais collé au bord ni noyé dans un visuel.
                </p>
                <p>
                  Pour voir des exemples plutôt que des listes, deux endroits où je regarde :{" "}
                  <a
                    href="https://muz.li/inspiration/logo/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    la galerie logo de Muzli
                  </a>{" "}
                  et{" "}
                  <a
                    href="https://www.behance.net/search/projects?search=logo%20trends%202027"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    les projets Behance sur le sujet
                  </a>
                  . Une tendance se juge sur cinquante exemples, pas sur la vignette d&apos;un
                  article.
                </p>
                <p>
                  Pour creuser :{" "}
                  <Link href={serviceHref("identite-de-marque")}>
                    notre offre identité de marque
                  </Link>
                  , <Link href={realisationPath("logofolio")}>les logos du studio</Link> ou
                  directement le{" "}
                  <Link href={routes.testerSonLogo}>test de lisibilité de votre logo</Link>.
                  Côté budget, le <Link href={routes.guidePrixLogo}>prix d&apos;un logo</Link>{" "}
                  et le <Link href={routes.guidePrixIdentite}>prix d&apos;une identité visuelle</Link>{" "}
                  donnent les fourchettes, poste par poste.
                </p>

                <h2 id="rebrandings">Six refontes récentes, et ce qu&apos;elles annoncent</h2>
                <p>
                  Les listes de tendances se vérifient sur les identités livrées. Voici six
                  refontes documentées, ce qu&apos;elles ont changé et ce que chacune prouve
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
                  les six directions de la section précédente, appliquées à des marques qui
                  ont les moyens de faire n&apos;importe quoi. C&apos;est l&apos;ordre dans
                  lequel je travaille un logo.
                </p>
                <p className={styles.note}>
                  Visuels : images de presse publiées par les sources citées, reproduites à
                  titre d&apos;illustration avec leur lien. Droits réservés aux marques et aux
                  agences concernées.
                </p>

                <h2 id="chiffres">Les cinq chiffres à retenir</h2>
                <p>
                  Ils viennent de deux études publiées en octobre 2026 et des seuils de
                  performance du web. Ils suffisent à trier la moitié des tendances.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>
                      Mesures publiées en octobre 2026, et seuils Core Web Vitals.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Mesure</th>
                        <th scope="col">Valeur</th>
                        <th scope="col">Ce que ça dit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Sites à une seule famille typographique</th>
                        <td className={styles.price}>60 %</td>
                        <td data-label="Ce que ça dit">La hiérarchie passe par l&apos;échelle, pas par le nombre de polices.</td>
                      </tr>
                      <tr>
                        <th scope="row">Part d&apos;Inter sur les sites Framer</th>
                        <td className={styles.price}>24 %</td>
                        <td data-label="Ce que ça dit">Le défaut d&apos;un outil devient le style d&apos;une époque.</td>
                      </tr>
                      <tr>
                        <th scope="row">Paires de sites quasi identiques, 2025&#8209;2026</th>
                        <td className={styles.price}>1 sur 200</td>
                        <td data-label="Ce que ça dit">Contre 1 sur 1 100 en 2021 : l&apos;uniformisation est mesurable.</td>
                      </tr>
                      <tr>
                        <th scope="row">Seuil d&apos;affichage principal (LCP)</th>
                        <td className={styles.price}>2,5 s</td>
                        <td data-label="Ce que ça dit">La tendance la plus rentable reste la vitesse.</td>
                      </tr>
                      <tr>
                        <th scope="row">Réactivité aux interactions (INP)</th>
                        <td className={styles.price}>200 ms</td>
                        <td data-label="Ce que ça dit">Une animation lourde se paie ici, pas dans la maquette.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className={styles.source}>
                  Sources : étude typographique Muzli sur 2 190 sites, octobre 2026 ; étude
                  Muzli sur 6 346 projets, octobre 2026 ; seuils Core Web Vitals, web.dev.
                </p>

                <Figure
                  src="/assets/img/guides/tendances-2027-performance.webp"
                  width={1600}
                  height={900}
                  alt="Panneau de métriques web : LCP passé de 4,4 à 1,8 seconde, INP de 310 à 120 millisecondes, CLS de 0,249 à 0,02, et poids des images réduit de 596 à 118 kilo-octets."
                  caption="Les trois métriques qui comptent, avant et après arbitrage. Le gain vient presque toujours des images et des scripts tiers."
                />

                <h2 id="ignorer">Ce qu&apos;on ignore volontairement en 2027</h2>
                <p>
                  Toutes les tendances ne méritent pas votre budget. Celles qu&apos;on
                  conseille d&apos;ignorer, même quand elles sont primées :
                </p>
                <ul>
                  <li>Les curseurs personnalisés, qui cassent les habitudes sans rien apporter.</li>
                  <li>Le scroll horizontal, pénible au trackpad et souvent cassé sur mobile.</li>
                  <li>La 3D décorative, coûteuse à produire et rarement utile à la compréhension.</li>
                  <li>Les animations d&apos;entrée qui retardent l&apos;accès au contenu.</li>
                  <li>Le glassmorphism appliqué à un paragraphe entier, illisible sur photo.</li>
                  <li>Le mode sombre décrété sans usage qui le justifie.</li>
                  <li>La personnalisation qui exige un traceur pour un gain invisible.</li>
                  <li>Les dark patterns déguisés en expérience soignée.</li>
                </ul>
                <p>
                  Une tendance qui demande un tutoriel pour être comprise n&apos;est pas une
                  tendance, c&apos;est une contrainte imposée au visiteur.
                </p>

                <h2 id="decider">Comment décider pour votre site</h2>
                <p>Quatre questions suffisent à trier, dans cet ordre.</p>
                <ol>
                  <li>
                    Est-ce que cela aide le visiteur à comprendre, choisir ou acheter ? Si
                    non, ce n&apos;est pas prioritaire.
                  </li>
                  <li>
                    Est-ce que cela tient dans votre budget de production et de maintenance ?
                    Un site qu&apos;on ne peut pas mettre à jour vieillit en six mois.
                  </li>
                  <li>
                    Est-ce que cela vous ressemble ? Si la tendance peut être copiée à
                    l&apos;identique par un concurrent, elle n&apos;est pas encore votre
                    identité.
                  </li>
                  <li>
                    Est-ce que cela reste rapide et accessible sur un téléphone d&apos;entrée
                    de gamme, en 4G ? Si la réponse est non, le gain est déjà annulé.
                  </li>
                </ol>
                <p>
                  Ensuite, on chiffre. Chez nous, une refonte complète tourne autour de
                  1 900 € en moyenne pour 3,5 à 5,5 jours de travail. Un site vitrine sur
                  mesure démarre à 2 000 €, un WordPress à 2 750 €, une{" "}
                  <Link href={routes.landingShopify}>boutique Shopify</Link> à
                  4 000 €. Ces repères viennent de notre{" "}
                  <Link href={routes.guidePrixSite}>guide des prix d&apos;un site</Link>, pas
                  d&apos;une moyenne d&apos;agence. Pour voir comment ces postes se
                  traduisent en prestation :{" "}
                  <Link href={serviceHref("site-ecommerce")}>
                    création de site web et e-commerce
                  </Link>
                  .
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>
                      Effort exprimé en jours-homme, pour un site vitrine de PME.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Chantier</th>
                        <th scope="col">Effort</th>
                        <th scope="col">Effet attendu</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Échelle typographique et une seule famille</th>
                        <td className={styles.price}>1 à 2 jours</td>
                        <td data-label="Effet attendu">Lisibilité, cohérence, page plus légère</td>
                      </tr>
                      <tr>
                        <th scope="row">Couleur d&apos;accent et contrastes</th>
                        <td className={styles.price}>1 jour</td>
                        <td data-label="Effet attendu">Mémorisation, accessibilité</td>
                      </tr>
                      <tr>
                        <th scope="row">Images, polices, scripts tiers</th>
                        <td className={styles.price}>2 à 5 jours</td>
                        <td data-label="Effet attendu">LCP et INP, donc conversion mobile</td>
                      </tr>
                      <tr>
                        <th scope="row">Design system à tokens</th>
                        <td className={styles.price}>5 à 15 jours</td>
                        <td data-label="Effet attendu">Cohérence, coût des supports suivants</td>
                      </tr>
                      <tr>
                        <th scope="row">Motion scénarisé</th>
                        <td className={styles.price}>2 à 5 jours</td>
                        <td data-label="Effet attendu">Perception de qualité, si le contenu suit</td>
                      </tr>
                      <tr>
                        <th scope="row">3D ou WebGL</th>
                        <td className={styles.price}>10 jours et plus</td>
                        <td data-label="Effet attendu">Différenciation, seulement si le produit s&apos;y prête</td>
                      </tr>
                      <tr>
                        <th scope="row">Photo et preuve de terrain</th>
                        <td className={styles.price}>0,5 à 2 jours</td>
                        <td data-label="Effet attendu">Confiance, différenciation durable</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  On teste ensuite. Une variante, deux semaines, un indicateur : clics sur le
                  bouton, profondeur de scroll, demandes de devis. Le goût personnel est un
                  point de départ, jamais une preuve.
                </p>

                <h2 id="garder">Ce qu&apos;on garde chez Sujee en 2027</h2>
                <p>
                  Trois choses, concrètement. Une typographie forte et lisible, avec une seule
                  famille et une échelle assumée. Une couleur qui sert de signal, pas de
                  décor. Et des pages rapides, accessibles, qui vont droit au but.
                </p>
                <p>
                  Le reste, on l&apos;utilise quand il sert le projet. Pas parce qu&apos;un
                  classement annuel l&apos;a mis en première position. Une tendance qui ne se
                  voit pas dans le budget ni dans les chiffres est un goût, et le goût se
                  discute.
                </p>
                <p>
                  Si votre site date d&apos;avant 2024, le premier chantier n&apos;est
                  probablement pas une refonte complète. C&apos;est un audit : ce qui charge,
                  ce qui bloque, ce qui convertit, ce qu&apos;on peut corriger en une semaine.
                </p>

                <Faq items={faqItems} />
                <div className={styles.sources}>
                  <h2 id="sources">Sources et méthode</h2>
                  <ul>
                    <li>
                      Muzli, « Font pairings 2026 », étude sur 2 190 sites de 24 galeries,
                      octobre 2026 :{" "}
                      <a
                        href="https://muz.li/blog/font-pairings-2026/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        muz.li
                      </a>
                    </li>
                    <li>
                      Muzli, « Are we out of new things? », analyse de 6 346 projets 2015-2026,
                      octobre 2026 :{" "}
                      <a
                        href="https://muz.li/blog/are-we-out-of-new-things/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        muz.li
                      </a>
                    </li>
                    <li>
                      Three.js Conf Paris, septembre 2026 : HTML in Canvas, origin trial Chrome
                      148 prolongé jusqu&apos;à Chrome 160, WebGPU par défaut dans three.js.
                    </li>
                    <li>
                      Seuils Core Web Vitals :{" "}
                      <a
                        href="https://web.dev/articles/vitals"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        web.dev
                      </a>
                    </li>
                    <li>European Accessibility Act, applicabilité depuis le 28 juin 2025.</li>
                    <li>
                      Projets cités : Awwwards, fiches bleibtgleich&apos;26, Anime.js, CoMinVi,
                      ERA Residence, et Red Blue Yellow Black Again pour Digital Da Vincis.
                    </li>
                    <li>
                      Visuels des projets : sélection{" "}
                      <a
                        href="https://muz.li/blog/the-best-creative-websites-of-the-month-april-2026/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Muzli Picks, avril 2026
                      </a>
                      . Sept séquences de six secondes, sans son, capturées sur les sites de Studio
                      Namma, Grilli Type (GT Mechanik), Obys, basement.studio (Looper),
                      THE UNKNOWN, Anime.js (Julian Garnier) et Loli Laboureau, plus un
                      schéma redessiné d&apos;après Muzli. Elles se lancent à l&apos;entrée
                      dans l&apos;écran, se mettent en pause en dehors, et restent immobiles
                      si le système demande moins d&apos;animation. Chaque visuel est crédité
                      et lié à sa source.
                    </li>
                    <li>
                      Prix :{" "}
                      <Link href={routes.guidePrixSite}>guide des prix d&apos;un site</Link>,
                      novembre 2026.
                    </li>
                    <li>
                      Lectures logo et branding recoupées pour la section « Tendance logo 2027 » :{" "}
                      <a href="https://lareclame.fr/tendances-graphiques-2027-344474" target="_blank" rel="noopener noreferrer">La Réclame, 3 décembre 2026</a>,{" "}
                      <a href="https://www.mathieumari.com/actualites/tendances-logo-2027" target="_blank" rel="noopener noreferrer">Mathieu Mari, 18 novembre 2026</a>,{" "}
                      <a href="https://mohamedfa.com/fr/insights/logo-design-trends-2027" target="_blank" rel="noopener noreferrer">Mohamed FA, 26 novembre 2026</a>,{" "}
                      <a href="https://mohamedfa.com/fr/insights/branding-trends-2027" target="_blank" rel="noopener noreferrer">Mohamed FA, branding 2027</a>,{" "}
                      <a href="https://codewebbarcelona.com/fr/tendances-design-logo-2027/" target="_blank" rel="noopener noreferrer">Code Web Barcelona, 8 octobre 2026</a>,{" "}
                      <a href="https://www.flyeralarm.com/blog/be_fr/tendances-graphiques-2027-6-styles-a-adopter-pour-votre-marque/" target="_blank" rel="noopener noreferrer">Flyeralarm</a> et{" "}
                      <a href="https://brandlic.studio/branding-trends-2027/" target="_blank" rel="noopener noreferrer">Brandlic Studio</a>.
                    </li>
                    <li>
                      Refontes citées : KFC par JKR (juin 2026, via Creapills), Pfizer par Team, Calendly par Smith &amp; Diction (août 2026, via Medium), Xerox (9 juin 2026, via Logos-World), Apple Music avec Fred Again (octobre 2026, via Dezeen) et Lacoste par Commission Studio (avril 2026, via FashionNetwork). Chaque carte renvoie à sa source.
                    </li>
                  </ul>
                  <p className={styles.note}>
                    Les tendances citées sont des signaux observés à la date de publication,
                    pas des prédictions. Les chiffres attribués à Muzli viennent de leurs
                    études, pas d&apos;une mesure faite par nos soins. Ils seront réévalués
                    après les premiers retours terrain. Les visuels de projets restent la
                    propriété de leurs auteurs, crédités sous chaque image, et sont retirés
                    sur simple demande.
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
              <p>Un site qui suit les tendances, ou un site qui vend ?</p>
              <p className={styles.ctaText}>
                Un audit de trois points : vitesse, lisibilité, chemins de conversion. Vous
                repartez avec la liste des corrections, même si vous ne travaillez pas avec le
                studio.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Parler de votre projet <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={serviceHref("identite-de-marque")}>
                Voir l&apos;offre identité de marque
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
