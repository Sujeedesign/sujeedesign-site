import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import styles from "./GuidePrixLogo.module.css";

/**
 * Page /guides/logo-studio-freelance-plateforme (D2).
 *
 * Guide de décision sur l'origine du logo. Il ne refait pas le guide de prix :
 * il explique ce que chaque option produit réellement, ce qu'elle ne produit
 * pas, et à quel moment il faut en changer. Les montants restent ceux publiés
 * dans /guides/prix-logo, aucune grille parallèle.
 */
export const pageMeta = {
  title: "Logo : plateforme, freelance ou studio ?",
  description:
    "Générateur à 20 €, freelance à 600 €, studio à 2 200 € : ce que chaque option livre vraiment, les six fichiers à exiger et quand changer d'option.",
};

export const aeo = {
  question: "Quelle différence entre un logo généré, un logo de freelance et un logo de studio ?",
  answer:
    "Un générateur produit une image à partir d'un formulaire : vous repartez avec un fichier, rarement les sources, et rien ne garantit que le signe soit distinctif ni déposable. Un freelance dessine un logo sur brief, avec deux ou trois pistes et les fichiers vectoriels si le contrat le prévoit. Un studio travaille la marque entière : nom, signe, typographies, couleurs, déclinaisons et règles d'usage, parce qu'un logo seul ne suffit pas à faire tenir un site, une carte et un emballage. Le prix suit cette différence de périmètre, pas la qualité du dessin.",
};

export const faqItems = [
  {
    question: "Un logo gratuit peut-il suffire ?",
    answer:
      "Pour une activité en test, un événement ou un projet qui va changer de nom, oui. Pour une marque que vous comptez garder, non : les générateurs livrent une image sans sources, parfois sous licence non commerciale, et le signe obtenu peut ressembler à celui d'une autre entreprise sans que personne ne l'ait vérifié.",
  },
  {
    question: "Peut-on déposer une marque avec un logo de générateur ?",
    answer:
      "Juridiquement, le dépôt ne dépend pas de l'outil mais de l'originalité et de la disponibilité du signe. En pratique, un logo construit à partir de formes et de polices proposées à des milliers d'utilisateurs a peu de chances d'être distinctif, et vous n'avez souvent pas les droits nécessaires pour revendiquer la création.",
  },
  {
    question: "Combien de pistes un freelance doit-il livrer ?",
    answer:
      "Deux ou trois, pas dix. Dix pistes signifient souvent dix esquisses rapides plutôt qu'une recherche. Le travail utile se voit dans les allers-retours sur une piste choisie, pas dans le nombre de propositions initiales.",
  },
  {
    question: "Pourquoi un studio coûte-t-il plus cher qu'un freelance pour un logo ?",
    answer:
      "Parce que le périmètre n'est pas le même. Chez nous, le logo seul démarre à 800 € et l'identité complète est à 2 200 € : la différence couvre les typographies, les couleurs, les déclinaisons, les règles d'usage et le guide de marque, c'est-à-dire tout ce qui permet d'utiliser le logo sans le abîmer.",
  },
  {
    question: "Quels fichiers faut-il exiger à la livraison ?",
    answer:
      "Le SVG, le fichier éditable du logiciel de création (AI ou EPS), un PDF vectoriel, des PNG transparents en deux tailles, une version monochrome et les déclinaisons horizontal, carré et symbole seul. Ajoutez la cession écrite des droits et les polices achetées à votre nom.",
  },
  {
    question: "À quel moment faut-il refaire son logo ?",
    answer:
      "Quand il ne tient plus sur les supports réels : illisible en favicon, impossible à broder, sans version monochrome, ou confondu avec un concurrent. Pas parce qu'il a vieilli visuellement. Un logo daté qui fonctionne coûte moins cher qu'un logo neuf qui casse le capital déjà accumulé.",
  },
];

const SOMMAIRE = [
  { href: "#options", label: "Quatre façons d'obtenir un logo" },
  { href: "#plateforme", label: "Ce qu'une plateforme livre" },
  { href: "#freelance", label: "Le freelance" },
  { href: "#studio", label: "Le studio" },
  { href: "#agence", label: "L'agence" },
  { href: "#fichiers", label: "Les six fichiers à exiger" },
  { href: "#prix", label: "Ce que le prix raconte" },
  { href: "#changer", label: "Quand changer d'option" },
  { href: "#choisir", label: "Trancher en cinq minutes" },
  { href: "#faq", label: "Questions fréquentes" },
];

const OPTIONS = [
  {
    nom: "Le générateur en ligne",
    qui: "Un formulaire, une bibliothèque de formes et de polices, parfois une IA.",
    cout: "0 à 200 €, souvent gratuit en échange d'un compte.",
    livre: "Un fichier PNG ou JPG, parfois un SVG basique, rarement les sources.",
    manque:
      "Pas de recherche, pas de vérification de similarité, licence d'usage limitée, aucune cession de droits.",
  },
  {
    nom: "Le freelance spécialisé",
    qui: "Une personne, un métier : dessin de logo, parfois illustration ou motion.",
    cout: "300 à 800 € pour un logo, selon l'expérience et le nombre de pistes.",
    livre: "Deux ou trois pistes, une piste retravaillée, les fichiers vectoriels si c'est écrit.",
    manque:
      "Les déclinaisons, les typographies et les règles d'usage sont souvent hors périmètre.",
  },
  {
    nom: "Le studio indépendant",
    qui: "Une ou deux personnes qui portent la direction artistique et la production.",
    cout: "800 € pour le logo, 2 200 € pour l'identité complète chez nous.",
    livre:
      "Recherche, pistes argumentées, signe, typographies, couleurs, déclinaisons et guide de marque.",
    manque: "La capacité à absorber plusieurs métiers en parallèle sur un même délai.",
  },
  {
    nom: "L'agence",
    qui: "Direction de création, DA, graphistes, parfois stratégie et photo en interne.",
    cout: "2 000 à 6 000 € pour une identité, davantage si la marque est accompagnée.",
    livre: "Le même périmètre, avec coordination, relecture et garantie de délai.",
    manque:
      "Le surcoût de structure se paie même quand le projet n'a pas besoin de coordination.",
  },
];

const FICHIERS = [
  {
    nom: "SVG",
    quoi: "Le vectoriel de référence, celui qui s'agrandit sans perte et reste net sur un écran.",
    pourquoi:
      "Sans SVG, votre logo sera flou en grand format et impossible à retoucher proprement.",
  },
  {
    nom: "AI ou EPS",
    quoi: "Le fichier éditable du logiciel de création, avec les calques et les tracés.",
    pourquoi:
      "C'est ce fichier qui permet à un autre graphiste de travailler sans redessiner votre logo.",
  },
  {
    nom: "PDF vectoriel",
    quoi: "La version prête pour l'imprimeur, avec les fonds perdus si nécessaire.",
    pourquoi:
      "Un imprimeur qui reçoit un JPEG vous facture le nettoyage, ou imprime un logo crénelé.",
  },
  {
    nom: "PNG transparent",
    quoi: "Deux tailles au moins, pour le web, les réseaux et les documents.",
    pourquoi:
      "Le fond blanc collé au logo est la cause la plus fréquente d'un logo inutilisable en ligne.",
  },
  {
    nom: "Version monochrome",
    quoi: "Le logo en noir seul et en blanc seul, sans dégradé ni couleur.",
    pourquoi:
      "Broderie, gravure, tampon, fax, partenariat : la moitié des usages réels sont en une couleur.",
  },
  {
    nom: "Déclinaisons",
    quoi: "Horizontal, carré, symbole seul, favicon.",
    pourquoi:
      "Un logo horizontal illisible en 32 pixels oblige à en créer un second, dans l'urgence.",
  },
];

const PRIX = [
  {
    option: "Générateur",
    prix: "0 à 200 €",
    temps: "quelques minutes",
    sources: "non",
    droits: "licence limitée",
  },
  {
    option: "Freelance",
    prix: "300 à 800 €",
    temps: "10 à 20 heures",
    sources: "selon contrat",
    droits: "cession à écrire",
  },
  {
    option: "Studio",
    prix: "800 € le logo, 2 200 € l'identité",
    temps: "10 à 20 h, 30 à 52 h pour l'identité",
    sources: "oui",
    droits: "cession incluse",
  },
  {
    option: "Agence",
    prix: "2 000 à 6 000 €",
    temps: "variable, avec coordination",
    sources: "oui",
    droits: "cession incluse",
  },
];

const CHANGER = [
  {
    titre: "De la plateforme au freelance",
    texte:
      "Dès que vous déposez la marque, imprimez un support ou devez décliner le logo sur autre chose qu'un écran. Un signe acheté 20 € ne tient pas ces trois usages, et le refaire coûte plus cher que le faire une fois.",
  },
  {
    titre: "Du freelance au studio",
    texte:
      "Quand le besoin dépasse le dessin : plusieurs supports, une charte à transmettre, un site à construire, un sous-produit à décliner. Le logo existe déjà, c'est le système autour qui manque.",
  },
  {
    titre: "Du studio à l'agence",
    texte: (
      <>
        Quand plusieurs métiers doivent avancer en parallèle sur une date fixe, avec des
        contenus à arbitrer. Le{" "}
        <Link href={routes.guideAgenceFreelance}>guide agence ou freelance</Link> détaille ce
        basculement et son coût réel.
      </>
    ),
  },
];

export function GuideLogoOptions() {
  return (
    <>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Logo :
              <br />
              plateforme ou <span className={styles.accent}>studio</span> ?
            </h1>
            <p className="intro">
              Un logo peut coûter 20 € ou 2 200 €, et ce n&apos;est pas une question de talent.
              C&apos;est une question de ce que vous emportez à la fin : une image, un dessin, ou
              un système utilisable partout. Voici ce que chaque option livre vraiment.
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
                <h2 id="options">Quatre façons d&apos;obtenir un logo</h2>
                <p>
                  La question n&apos;est pas « quel est le meilleur logo », mais « qui produit
                  quoi, et qu&apos;est-ce que je garde à la fin ». Quatre options existent
                  réellement sur le marché français, et elles ne livrent pas le même objet.
                </p>
                {OPTIONS.map((option) => (
                  <div key={option.nom}>
                    <h3>{option.nom}</h3>
                    <p>
                      <strong>Qui le produit.</strong> {option.qui}
                    </p>
                    <p>
                      <strong>Ce que ça coûte.</strong> {option.cout}
                    </p>
                    <p>
                      <strong>Ce que vous emportez.</strong> {option.livre}
                    </p>
                    <p>
                      <strong>Ce qui manque.</strong> {option.manque}
                    </p>
                  </div>
                ))}

                <h2 id="plateforme">Ce qu&apos;une plateforme livre vraiment</h2>
                <p>
                  Un générateur ne dessine pas votre marque, il assemble des formes déjà
                  dessinées. C&apos;est rapide, parfois correct visuellement, et parfaitement
                  suffisant pour un projet personnel. Le problème n&apos;est pas là : il est dans
                  ce qui ne suit pas.
                </p>
                <p>
                  D&apos;abord les fichiers. La plupart des offres gratuites livrent un PNG de
                  quelques centaines de pixels. Le SVG est réservé à l&apos;offre payante, quand
                  il existe. Ensuite les droits : la licence autorise souvent un usage personnel
                  ou limite le commercial, et vous n&apos;êtes pas le titulaire de la création.
                  Enfin la distinctivité : les formes proposées sont utilisées par des milliers
                  d&apos;entreprises, et personne n&apos;a vérifié que votre signe ne ressemble
                  pas à celui d&apos;un concurrent dans votre secteur.
                </p>
                <p>
                  Cela ne condamne pas l&apos;outil. Un logo de générateur peut tenir six mois,
                  le temps de tester une activité. Il ne tient pas le jour où vous imprimez, où
                  vous déposez la marque, ou où un client vous demande vos fichiers pour un
                  partenaire. Ce jour-là, vous repayez.
                </p>

                <h2 id="freelance">Le freelance : un métier, un périmètre</h2>
                <p>
                  Un freelance dessine sur brief. Il pose des questions, propose deux ou trois
                  pistes, en retravaille une, puis livre. Le prix va de 300 à 800 € pour un logo,
                  ce qui correspond à dix ou vingt heures de travail selon l&apos;expérience et
                  le nombre d&apos;allers-retours. C&apos;est le bon format quand le besoin est
                  précis et que vous savez ce que vous voulez.
                </p>
                <p>
                  Le piège est le périmètre. Un devis à 400 € peut inclure les fichiers
                  vectoriels, ou seulement un PNG. Il peut prévoir les déclinaisons, ou les
                  facturer ensuite. Il peut inclure une cession de droits, ou la laisser implicite.
                  La différence entre deux devis de freelance ne se joue presque jamais sur le
                  dessin, mais sur ces trois lignes.
                </p>
                <p>
                  Demandez donc noir sur blanc : combien de pistes, combien d&apos;allers-retours,
                  quels fichiers, quelles déclinaisons, et à qui appartiennent les droits. Un
                  professionnel sérieux répond sans se vexer.
                </p>

                <h2 id="studio">Le studio : la marque, pas seulement le dessin</h2>
                <p>
                  Un studio ne vend pas un logo, il vend un système. Le signe est une pièce parmi
                  d&apos;autres : le nom, les typographies, la palette, les règles de mise en
                  page, les déclinaisons et le guide qui explique comment tout cela s&apos;utilise.
                  C&apos;est ce qui permet à votre site, votre carte et votre emballage de se
                  ressembler sans que vous ayez à rappeler le graphiste à chaque support.
                </p>
                <p>
                  Chez nous, le logo seul démarre à 800 € et l&apos;identité complète est à
                  2 200 €. L&apos;écart correspond à du travail réel : les typographies, les
                  couleurs, les déclinaisons, et le temps de documenter les règles. Le guide
                  prix du logo détaille ces paliers, et le{" "}
                  <Link href={routes.guidePrixIdentite}>guide du prix d&apos;une identité</Link>{" "}
                  montre ce qui s&apos;ajoute au-delà.
                </p>
                <p>
                  C&apos;est l&apos;option à retenir quand le logo doit vivre sur plusieurs
                  supports dès le départ, ou quand vous n&apos;avez pas de compétence graphique
                  en interne pour arbitrer. Vous payez une fois pour ne plus avoir à trancher
                  seul chaque déclinaison.
                </p>

                <h2 id="agence">L&apos;agence : quand le logo n&apos;est pas le sujet</h2>
                <p>
                  Une agence devient pertinente quand le logo n&apos;est qu&apos;un élément
                  d&apos;un dispositif plus large : lancement, campagne, refonte complète,
                  plusieurs langues, plusieurs marchés. Le prix monte, de 2 000 à 6 000 € pour
                  une identité, parce que vous payez aussi la coordination, la relecture et la
                  capacité à tenir une date.
                </p>
                <p>
                  Si votre projet tient dans une identité et un site, cette structure ne sert à
                  rien. Le guide{" "}
                  <Link href={routes.guideAgenceFreelance}>agence ou freelance</Link> donne les
                  cinq questions qui permettent de trancher sans se tromper.
                </p>

                <h2 id="fichiers">Les six fichiers qui font la différence</h2>
                <p>
                  C&apos;est le contrôle le plus simple et le plus révélateur. Un logo sans ces
                  six livrables n&apos;est pas un logo, c&apos;est une image. Peu importe le prix
                  payé ou la beauté du dessin.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>Les livrables à exiger, quel que soit le prestataire, 2026.</caption>
                    <thead>
                      <tr>
                        <th scope="col">Fichier</th>
                        <th scope="col">À quoi il sert</th>
                        <th scope="col">Sans lui</th>
                      </tr>
                    </thead>
                    <tbody>
                      {FICHIERS.map((fichier) => (
                        <tr key={fichier.nom}>
                          <th scope="row">{fichier.nom}</th>
                          <td data-label="À quoi il sert">{fichier.quoi}</td>
                          <td data-label="Sans lui">{fichier.pourquoi}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Ajoutez deux documents qui ne sont pas des fichiers graphiques : la cession
                  écrite des droits patrimoniaux, et les polices achetées à votre nom quand
                  elles ne sont pas libres. Sans ces deux pièces, vous pouvez utiliser le logo,
                  mais pas le défendre.
                </p>
                <p>
                  Pour vérifier ce que vous avez déjà, le{" "}
                  <Link href={routes.testerSonLogo}>test de logo</Link> mesure la lisibilité, le
                  contraste et le comportement en une seule couleur, directement dans le
                  navigateur.
                </p>

                <h2 id="prix">Ce que le prix raconte vraiment</h2>
                <p>
                  Un prix de logo ne mesure pas la qualité du dessin, il mesure le temps et le
                  périmètre. La colonne la plus utile du tableau ci-dessous n&apos;est pas le
                  montant, c&apos;est le nombre d&apos;heures : diviser le prix par le temps
                  donne le tarif réel du prestataire et permet de comparer ce qui est comparable.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>
                      Périmètre réel par option, d&apos;après les fourchettes du guide prix du
                      logo, décembre 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Option</th>
                        <th scope="col">Prix</th>
                        <th scope="col">Temps de travail</th>
                        <th scope="col">Sources</th>
                        <th scope="col">Droits</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRIX.map((ligne) => (
                        <tr key={ligne.option}>
                          <th scope="row">{ligne.option}</th>
                          <td data-label="Prix">{ligne.prix}</td>
                          <td data-label="Temps de travail">{ligne.temps}</td>
                          <td data-label="Sources">{ligne.sources}</td>
                          <td data-label="Droits">{ligne.droits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Le marché va de 40 € à 6 000 € pour un logo, ce qui n&apos;a aucun sens si
                  l&apos;on compare les extrêmes. Entre 300 et 800 €, vous achetez du temps de
                  dessin. Entre 800 et 2 200 €, vous achetez du temps de conception et de
                  documentation. Au-delà, vous payez une structure et une coordination, qui se
                  justifient sur un lancement complet, pas sur un signe.
                </p>

                <h2 id="changer">Quand changer d&apos;option</h2>
                <p>
                  On ne change pas d&apos;option par envie, on change quand un usage précis
                  casse. Ces trois basculements couvrent la majorité des cas.
                </p>
                {CHANGER.map((item) => (
                  <p key={item.titre}>
                    <strong>{item.titre}.</strong> {item.texte}
                  </p>
                ))}

                <h2 id="choisir">Trancher en cinq minutes</h2>
                <p>
                  Trois questions suffisent. Si vous répondez « non » aux trois, un générateur
                  fera l&apos;affaire pour l&apos;instant. Si vous répondez « oui » à la
                  première, prenez un freelance. Si vous répondez « oui » à la deuxième ou à la
                  troisième, prenez un studio.
                </p>
                <ul>
                  <li>
                    <strong>Est-ce que je vais imprimer, déposer la marque ou travailler avec
                    des partenaires ?</strong> Un fichier sans sources ni cession ne tient pas
                    ces usages.
                  </li>
                  <li>
                    <strong>Est-ce que le logo devra vivre sur plusieurs supports dès le
                    départ ?</strong> Site, réseaux, carte, enseigne, emballage : c&apos;est un
                    système, pas un dessin.
                  </li>
                  <li>
                    <strong>Est-ce que quelqu&apos;un doit pouvoir utiliser la marque sans moi
                    ?</strong> Un prestataire, un salarié, un imprimeur : il faut des règles
                    écrites, donc un guide de marque.
                  </li>
                </ul>
                <p>
                  Pour préparer la demande, le{" "}
                  <Link href={routes.generateurBriefIdentite}>générateur de brief identité</Link>{" "}
                  pose les questions qui manquent toujours, et le{" "}
                  <Link href={routes.guidePrixLogo}>guide des prix du logo</Link> donne les
                  fourchettes détaillées par palier. Côté livraison, la page{" "}
                  <Link href={serviceHref("identite-de-marque")}>identité de marque</Link> décrit
                  ce qui est remis quand on travaille avec le studio.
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
              <p>Un logo qui tient partout.</p>
              <p className={styles.ctaText}>
                Envoyez-moi votre logo actuel ou votre brief : je vous dis ce qui manque
                réellement, fichiers et droits compris, sans refaire ce qui fonctionne.
              </p>
            </div>
            <div className={styles.ctaLinks}>
              <Link className="btn-fill btn-fill--light" href={routes.contact}>
                Faire vérifier mon logo <span aria-hidden="true">↗</span>
              </Link>
              <Link className="btn-line btn-line--light" href={routes.testerSonLogo}>
                Tester mon logo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
