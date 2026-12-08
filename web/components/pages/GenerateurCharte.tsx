/**
 * Page /ressources/generateur-charte-graphique (tâche O2).
 *
 * Le contenu éditorial est rendu par le serveur, l'outil est un îlot client.
 * Les palettes sont dérivées de 1 à 3 couleurs et rien n'est envoyé à un serveur.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { CharteGenerator } from "@/components/CharteGenerator";
import { routes, serviceHref } from "@/lib/routes";
import styles from "./GenerateurCharte.module.css";
import { ToolStage } from "../ToolStage";

export const pageMeta = {
  title: "Générateur de charte graphique gratuit",
  description:
    "Construisez une palette de 10 tons par couleur, une paire typographique et des jetons CSS. Export PNG, CSS et JSON. Gratuit, sans inscription.",
};

/**
 * Réponse courte du bloc « En bref » et première entrée du `FAQPage`.
 * Aucune valeur qui ne soit affichée plus bas.
 */
export const aeo = {
  question: "Comment construire une charte graphique simplement ?",
  answer:
    "Une charte tient en trois décisions : une couleur principale déclinée en tons clairs et foncés, deux rôles typographiques (titres et texte courant), et des règles d'usage vérifiées en contraste. Ce générateur produit dix tons par couleur, contrôle les paires WCAG 2.2 et exporte la planche en PNG plus les jetons en CSS ou JSON. Tout se calcule dans le navigateur.",
};

const SOMMAIRE = [
  { href: "#outil", label: "Le générateur" },
  { href: "#contenu", label: "Ce que contient une charte" },
  { href: "#palette", label: "Construire une palette" },
  { href: "#typo", label: "Les deux rôles typographiques" },
  { href: "#erreurs", label: "Les erreurs qui coûtent" },
  { href: "#methode", label: "Comment l'utiliser" },
  { href: "#faq", label: "Questions fréquentes" },
];

export const faqItems = [
  {
    question: "Le générateur remplace-t-il un travail de charte graphique ?",
    answer:
      "Non. Il fixe la partie mesurable : tons, contrastes, rôles typographiques, jetons techniques. Une charte complète ajoute le logotype et ses règles de protection, les grilles de mise en page, le traitement photo, les déclinaisons print et le ton éditorial. Ces choix demandent un arbitrage, pas un formulaire.",
  },
  {
    question: "Mes couleurs ou mon logo sont-ils envoyés quelque part ?",
    answer:
      "Non. Les couleurs saisies et le fichier de logo restent dans votre navigateur : le relevé se fait dans un canvas local, l'image n'est jamais transmise, et aucun compte n'est créé. Les exports sont générés sur votre machine.",
  },
  {
    question: "Pourquoi dix tons par couleur ?",
    answer:
      "Parce qu'une seule couleur ne suffit jamais : un ton clair sert de fond, une teinte moyenne d'aplat commercial, un ton foncé de texte ou de survol. Dix paliers, numérotés de 50 à 900, couvrent les états d'une interface et les aplats d'un document sans improviser une nuance à chaque écran.",
  },
  {
    question: "Que contient le fichier CSS exporté ?",
    answer:
      "Trois rampes de variables : principal, neutre et accent, de 50 à 900, plus les deux familles typographiques. Il s'installe tel quel dans une feuille de style existante ; les noms de variables sont stables, ce qui permet de changer une teinte à un seul endroit.",
  },
  {
    question: "Comment savoir si mes couleurs sont lisibles ?",
    answer:
      "La planche affiche quatre paires mesurées avec la formule du WCAG 2.2 : texte principal, texte blanc sur la couleur principale, texte foncé sur le ton le plus clair, texte secondaire. Sous 4,5:1 pour du texte courant, il faut foncer le ton ou changer la couleur du texte, pas grossir la police.",
  },
];

export function GenerateurCharte() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Une couleur de marque,
              <br />
              une <span className={styles.accent}>charte qui tient</span>
            </h1>
            <p className="intro">
              Trois couleurs suffisent pour dériver une palette complète : dix tons chacune, des
              contrastes vérifiés, deux rôles typographiques. La planche se prévisualise en direct et
              s&apos;exporte en PNG, CSS ou JSON. Aucun compte, rien qui parte vers un serveur.
            </p>
          </div>
        </div>
      </header>

      <ToolStage
        id="outil"
        title="Le générateur de charte"
        lead="Entrez vos couleurs ou importez un logo, choisissez une paire typographique, contrôlez les contrastes, puis téléchargez la planche et les jetons techniques."
      >
        <CharteGenerator />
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
                <h2 id="contenu">Ce que contient une charte graphique</h2>
                <p>
                  Une charte est un document de décision. Elle dit ce qui est autorisé, ce qui est
                  interdit, et pourquoi. Sur le terrain, elle évite trois conversations qui reviennent
                  tous les mois : quelle nuance exacte de la couleur de marque, quelle police pour un
                  titre, et jusqu&apos;où on peut éclaircir un fond sans rendre le texte illisible.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>Blocs d&apos;une charte, ce que ce générateur couvre et ce qu&apos;il laisse à l&apos;étude.</caption>
                    <thead>
                      <tr>
                        <th scope="col">Bloc</th>
                        <th scope="col">Contenu</th>
                        <th scope="col">Ici</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Couleurs</th>
                        <td>Teintes principales, neutres, accents, états</td>
                        <td data-label="Ici">Couvert, 10 tons par couleur</td>
                      </tr>
                      <tr>
                        <th scope="row">Typographie</th>
                        <td>Familles, rôles, échelle, interlignage</td>
                        <td data-label="Ici">Paire et rôles proposés</td>
                      </tr>
                      <tr>
                        <th scope="row">Accessibilité</th>
                        <td>Contrastes, tailles minimales, focus</td>
                        <td data-label="Ici">Contrastes mesurés WCAG 2.2</td>
                      </tr>
                      <tr>
                        <th scope="row">Logotype</th>
                        <td>Zone de protection, tailles, fonds interdits</td>
                        <td data-label="Ici">Hors périmètre</td>
                      </tr>
                      <tr>
                        <th scope="row">Mise en page</th>
                        <td>Grilles, marges, hiérarchie, gabarits</td>
                        <td data-label="Ici">Hors périmètre</td>
                      </tr>
                      <tr>
                        <th scope="row">Images et ton</th>
                        <td>Traitement photo, vocabulaire, exemples</td>
                        <td data-label="Ici">Hors périmètre</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Autrement dit : l&apos;outil enlève la partie mécanique et la partie mesurable, qui
                  sont aussi celles où l&apos;improvisation se voit le plus vite. Le reste demande un
                  regard et une intention, ce qu&apos;aucun générateur ne fournit.
                </p>

                <h2 id="palette">Construire une palette qui ne s&apos;effondre pas</h2>
                <p>
                  Une marque tient rarement sur une seule couleur. Il faut un fond clair pour respirer,
                  un aplat moyen pour les boutons, un ton foncé pour le texte posé sur ce même fond
                  clair. Partir d&apos;un seul code hexadécimal et éclaircir à l&apos;œil produit
                  presque toujours une rampe qui se casse : les tons clairs virent au pastel délavé, les
                  tons foncés au marron.
                </p>
                <p>
                  La méthode retenue ici conserve la teinte et fait varier deux paramètres : la clarté,
                  en dix paliers réguliers, et la saturation, réduite dans les tons clairs pour éviter
                  le pastel et légèrement reprise dans les tons foncés pour garder la couleur lisible.
                  C&apos;est ce que fait un nuancier professionnel, en plus de l&apos;œil.
                </p>
                <p>
                  Les numéros 50 à 900 ne sont pas décoratifs : ce sont des noms stables. Un bouton
                  secondaire utilise toujours la même marche, quelle que soit la marque. Le jour où la
                  couleur change, la structure ne bouge pas.
                </p>

                <h2 id="typo">Les deux rôles typographiques</h2>
                <p>
                  Une charte utile ne liste pas douze polices, elle définit deux rôles. Le rôle
                  d&apos;affichage porte les titres, les gros chiffres, les accroches : il peut être
                  expressif, serré, avec un caractère marqué. Le rôle de texte porte les paragraphes,
                  les formulaires, les légendes : il doit disparaître, c&apos;est-à-dire se lire sans
                  effort à 16 pixels sur un téléphone.
                </p>
                <p>
                  Trois combinaisons sont proposées plus haut, toutes composées avec les familles
                  réellement utilisées sur ce site, ce qui garantit qu&apos;elles s&apos;affichent
                  vraiment et vite. La troisième, avec une monospace en texte courant, est un piège
                  classique : très juste pour une marque produit ou technique, fatigante dès trois
                  paragraphes.
                </p>
                <p>
                  Deux rôles suffisent dans la majorité des cas. Un troisième caractère, pour les
                  citations ou les chiffres, ne se justifie que s&apos;il a un usage identifiable dans
                  la maquette, pas pour « enrichir » le système.
                </p>

                <h2 id="erreurs">Les trois erreurs qui coûtent le plus</h2>
                <p>
                  <strong>Le gris du texte secondaire.</strong> On éclaircit un gris pour hiérarchiser,
                  il passe sur grand écran et disparaît sur téléphone. La rampe neutre de la planche
                  donne des tons déjà testés ; le 700 reste le plus clair acceptable pour du texte
                  courant sur fond blanc.
                </p>
                <p>
                  <strong>La couleur de marque en texte sur fond blanc.</strong> Un vermillon ou un
                  vert vif passent rarement 4,5:1. Le réflexe correct est de garder la teinte et de
                  prendre la marche 700 ou 800 pour le texte, la 500 restant réservée aux aplats.
                </p>
                <p>
                  <strong>La palette sans neutres.</strong> Une charte qui ne définit que des couleurs
                  vives laisse chacun choisir son gris de filet, de fond de carte et de texte courant.
                  Résultat : quatre gris différents sur la même page. Les neutres se décident au même
                  moment que le reste, pas au moment de coder.
                </p>

                <h2 id="methode">Comment l&apos;utiliser sans se tromper</h2>
                <ol>
                  <li>Partez de la couleur réelle de la marque, relevée sur le fichier source, pas sur une capture d&apos;écran.</li>
                  <li>Importez le logo pour retrouver ses couleurs si vous ne les avez pas sous la main, puis vérifiez les codes à l&apos;œil : un JPEG déplace les tons.</li>
                  <li>Réglez la couleur principale, puis la neutre, puis l&apos;accent. Trois suffisent.</li>
                  <li>Lisez les quatre contrastes de la planche. Tout ce qui est sous 4,5:1 se corrige maintenant, pas après la mise en ligne.</li>
                  <li>Choisissez la paire typographique, téléchargez la planche pour la présenter, et les jetons CSS pour les développeurs.</li>
                </ol>
                <p>
                  Pour situer le budget d&apos;une charte complète, le guide des prix de la{" "}
                  <Link href={routes.guidePrixCharte}>charte graphique</Link> détaille ce qui est
                  réellement livré à chaque niveau. Le{" "}
                  <Link href={routes.testContraste}>test de contraste</Link> vérifie ensuite des paires
                  précises, y compris sur un site déjà en ligne, et le{" "}
                  <Link href={routes.testerSonLogo}>test de logo</Link> contrôle la tenue de la marque
                  à 16 pixels. Côté studio, la prestation{" "}
                  <Link href={serviceHref("identite-de-marque")}>identité de marque</Link> couvre la
                  charte complète, logotype et déclinaisons comprises.
                </p>

                <Faq items={faqItems} />

                <p>
                  Une charte existe pour être appliquée. Si elle reste dans un PDF que personne
                  n&apos;ouvre, ce sont les jetons techniques, pas les planches, qui feront la
                  différence : ce sont eux qu&apos;un développeur utilise tous les jours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
