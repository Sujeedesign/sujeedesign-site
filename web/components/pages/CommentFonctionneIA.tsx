/**
 * /guides/comment-fonctionne-une-ia : la mécanique, expliquée sans jargon.
 * Sert de socle pédagogique aux cinq autres pages du cluster IA.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { IaSerie } from "@/components/pages/IaSerie";
import { routes } from "@/lib/routes";
import styles from "./IaPage.module.css";

export const pageMeta = {
  title: "Comment fonctionne une IA générative",
  description:
    "Tokens, fenêtre de contexte, probabilités, hallucinations : la mécanique d'un modèle de langage expliquée en clair, et ce que ça change à l'usage.",
};

export const aeo = {
  question: "Comment fonctionne une IA générative, concrètement ?",
  answer:
    "Un modèle de langage ne cherche pas une réponse dans une base : il calcule, mot après mot, la suite la plus probable de ce qu'on lui a donné à lire. Le texte est découpé en tokens, chaque token est transformé en nombres, et le modèle prédit le suivant à partir de tout ce qui tient dans sa fenêtre de contexte : vos instructions, l'historique, les documents fournis. Il n'a ni mémoire de la conversation précédente, ni accès à Internet par défaut, et il ne sait pas distinguer une information vraie d'une information plausible. C'est pour cela qu'il faut lui donner le bon contexte et vérifier les faits sensibles.",
};

export const faqItems = [
  {
    question: "Un modèle de langage comprend-il ce qu'il lit ?",
    answer:
      "Il ne comprend pas au sens où on l'entend pour un humain : il n'a ni intention, ni croyance, ni expérience du monde. Il a appris des régularités statistiques extrêmement fines entre des morceaux de texte, et il les reconstitue. Cela suffit pour reformuler, résumer, traduire, classer ou écrire dans un style donné. Cela ne suffit pas pour garantir un fait, un chiffre ou une règle juridique.",
  },
  {
    question: "Qu'est-ce qu'un token, et pourquoi ça compte ?",
    answer:
      "Un token est un morceau de mot, pas un mot entier. « anticonstitutionnellement » sera découpé en plusieurs tokens, alors que « le » en sera un seul. En français, comptez environ 3 à 4 caractères par token, soit à peu près 0,75 mot. Toute la facturation et toute la limite de contexte se calculent en tokens, jamais en pages : un document de 20 pages peut peser 12 000 tokens, et un modèle facturé 2 dollars le million vous coûte alors quelques centimes.",
  },
  {
    question: "Pourquoi une IA invente-t-elle des choses ?",
    answer:
      "Parce que sa tâche est de produire la suite la plus plausible, pas la plus vraie. Quand une information manque, une réponse bien formée reste statistiquement plus probable qu'un aveu d'ignorance : le modèle comble le trou. Les cas à risque sont connus : question très précise sur un sujet rare, absence de source dans le contexte, demande insistante d'un chiffre ou d'une citation, sujet récent postérieur à sa date de coupure.",
  },
  {
    question: "Que se passe-t-il quand la conversation devient trop longue ?",
    answer:
      "Le modèle ne voit que ce qui tient dans sa fenêtre de contexte. Au-delà, les éléments les plus anciens sortent du champ, en général les premières instructions. Le symptôme est classique : au bout de trente échanges, l'IA oublie la consigne de ton ou le format demandé. La parade est de reformuler l'essentiel tous les dix échanges, ou de travailler avec un document de référence que l'on re-fournit.",
  },
  {
    question: "Les modèles « qui réfléchissent » sont-ils vraiment meilleurs ?",
    answer:
      "Ils sont meilleurs sur les tâches à étapes : maths, code, analyse de données, planification. Le modèle produit des tokens intermédiaires avant de répondre, et ces tokens sont facturés comme de la sortie. Sur une reformulation ou un résumé, ils n'apportent rien et coûtent plus cher. La bonne pratique est de réserver le raisonnement aux tâches qui en ont besoin, pas de le laisser activé par défaut partout.",
  },
  {
    question: "Un modèle plus gros est-il toujours meilleur ?",
    answer:
      "Non. Un petit modèle récent et bien entraîné peut battre un gros modèle de deux ans sur une tâche étroite, pour un coût dix fois inférieur. La taille compte surtout pour les connaissances générales et les tâches complexes. Pour classer des e-mails, extraire des champs ou reformuler un paragraphe, un modèle rapide et bon marché suffit et donne un meilleur rapport qualité-prix.",
  },
];

export function CommentFonctionneIA() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Comment fonctionne
              <br />
              une <span className={styles.accent}>IA générative</span>
            </h1>
            <p className="intro">
              Derrière chaque réponse, il y a une opération très simple répétée des milliers de
              fois : prédire le morceau de mot suivant. Comprendre cette mécanique suffit à
              expliquer pourquoi l&apos;IA est excellente sur la forme, fragile sur les faits, et
              pourquoi la qualité de votre demande compte plus que le choix du modèle.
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
          <div className="legal">
            <nav className="toc" aria-label="Sommaire de la page">
              <a href="#prediction">Un modèle prédit</a>
              <a href="#token">Le token</a>
              <a href="#contexte">La fenêtre de contexte</a>
              <a href="#hallucination">Pourquoi ça invente</a>
              <a href="#raisonnement">Le raisonnement</a>
              <a href="#open">Ouvert ou fermé</a>
              <a href="#consequences">Cinq conséquences</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="prose">
              <h2 id="prediction">Un modèle ne cherche pas, il prédit</h2>
              <p>
                Quand vous demandez « quel est le prix d&apos;un site vitrine », le modèle ne se
                connecte à aucun tarif. Il a appris, sur des milliards de pages, dans quel ordre
                les mots ont l&apos;habitude de s&apos;enchaîner quand on parle de prix et de site
                vitrine. Il produit alors la suite la plus vraisemblable, un token après l&apos;autre,
                en tenant compte de ce que vous venez d&apos;écrire.
              </p>
              <p>
                C&apos;est ce qui explique le paradoxe le plus déroutant de ces outils : la phrase
                est presque toujours bien construite, et pourtant elle peut être fausse. La
                grammaire et le style sont le résultat direct de l&apos;apprentissage. La vérité,
                elle, n&apos;est qu&apos;une propriété émergente, jamais garantie.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    Ce qu&apos;un modèle fait très bien, et ce qu&apos;il ne fait pas du tout.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Ce qu&apos;il fait bien</th>
                      <th scope="col">Ce qu&apos;il ne fait pas</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Reformuler, résumer, changer de ton</th>
                      <td>Vérifier un fait, un chiffre, une date</td>
                    </tr>
                    <tr>
                      <th scope="row">Traduire et adapter à un public</th>
                      <td>Savoir qu&apos;il ne sait pas</td>
                    </tr>
                    <tr>
                      <th scope="row">Classer, extraire, structurer des informations</th>
                      <td>Lire un site sans outil de recherche</td>
                    </tr>
                    <tr>
                      <th scope="row">Produire un premier jet, une trame, une liste</th>
                      <td>Se souvenir de votre dernière conversation</td>
                    </tr>
                    <tr>
                      <th scope="row">Suivre un format imposé</th>
                      <td>Respecter une règle métier qu&apos;on ne lui a pas donnée</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 id="token">Le token, unité de tout</h2>
              <p>
                Avant de calculer quoi que ce soit, le modèle découpe le texte en <strong>tokens</strong>.
                Un token n&apos;est pas un mot : c&apos;est un morceau de mot, choisi par un algorithme
                de compression. Les mots fréquents tiennent en un token, les mots rares ou longs en
                prennent plusieurs, et une faute de frappe peut en ajouter un ou deux.
              </p>
              <p>
                Cette unité sert à trois choses : facturer (les prix sont donnés au million de
                tokens), limiter (la fenêtre de contexte se compte en tokens), et expliquer les
                bizarreries. Un modèle qui bute sur un mot très long, qui compte mal les lettres
                d&apos;un mot ou qui recopie mal une référence produit souvent une erreur de
                découpage, pas un manque d&apos;intelligence.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    Ordres de grandeur à retenir pour estimer un coût ou une limite.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Élément</th>
                      <th scope="col">Équivalent approximatif</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1 token</th>
                      <td>3 à 4 caractères en français, environ 0,75 mot</td>
                    </tr>
                    <tr>
                      <th scope="row">1 page A4 de texte</th>
                      <td>700 mots, soit 900 à 1 100 tokens</td>
                    </tr>
                    <tr>
                      <th scope="row">Un contrat de 30 pages</th>
                      <td>20 000 tokens environ</td>
                    </tr>
                    <tr>
                      <th scope="row">Une conversation de 40 échanges</th>
                      <td>8 000 à 15 000 tokens cumulés</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 id="contexte">La fenêtre de contexte, ou la mémoire de travail</h2>
              <p>
                À chaque réponse, le modèle ne voit qu&apos;une chose : le contenu de sa{" "}
                <strong>fenêtre de contexte</strong>. Elle contient vos instructions, l&apos;historique
                de l&apos;échange, les documents que vous avez joints, et le début de la réponse en
                cours de rédaction. Tout ce qui n&apos;est pas dans cette fenêtre n&apos;existe pas
                pour lui.
              </p>
              <p>
                Trois conséquences pratiques. D&apos;abord, « il connaît mon dossier » est faux : il
                connaît ce que vous venez de lui coller. Ensuite, plus la conversation s&apos;allonge,
                plus les premières consignes reculent, jusqu&apos;à sortir du champ : c&apos;est
                l&apos;oubli classique du ton ou du format après trente messages. Enfin, un contexte
                long coûte cher, puisque chaque échange renvoie tout l&apos;historique au modèle.
              </p>
              <p>
                Les modèles récents annoncent des fenêtres de plusieurs centaines de milliers de
                tokens, parfois un million. Cela ne veut pas dire qu&apos;il faut tout y mettre : la
                qualité d&apos;attention baisse sur les informations noyées au milieu d&apos;un très
                long contexte. Un dossier de dix pages bien choisi vaut mieux que cinquante pages
                envoyées « au cas où ».
              </p>

              <h2 id="hallucination">Pourquoi ça invente, et comment ça se repère</h2>
              <p>
                Une hallucination n&apos;est pas un bug : c&apos;est le fonctionnement normal du
                modèle appliqué à une question dont il n&apos;a pas la réponse. Privé de
                l&apos;information, il produit la suite la plus plausible, et une affirmation
                assurée est plus probable qu&apos;un « je ne sais pas ». Le résultat est d&apos;autant
                plus convaincant que le style est bon.
              </p>
              <p>Quatre situations augmentent nettement le risque :</p>
              <ol>
                <li>
                  <strong>Une question précise sur un sujet rare.</strong> Plus la réponse est
                  spécifique et peu documentée, plus le modèle comble.
                </li>
                <li>
                  <strong>Une demande de chiffre, de date ou de citation.</strong> Le format exige
                  une valeur exacte, le modèle en fabrique une crédible.
                </li>
                <li>
                  <strong>Un sujet postérieur à la date de coupure.</strong> Chaque éditeur publie
                  la date des données d&apos;entraînement ; tout ce qui est plus récent est hors de
                  sa connaissance, sauf recherche web activée.
                </li>
                <li>
                  <strong>Une formulation qui présuppose la réponse.</strong> « Explique pourquoi ce
                  texte est de 1998 » pousse à confirmer, même si la date est fausse.
                </li>
              </ol>
              <p>
                La parade tient en trois gestes : demander la source quand un fait est cité,
                fournir soi-même le document de référence plutôt que de compter sur sa mémoire,
                et poser la question sous forme ouverte (« quelle est la date ? » plutôt que « c&apos;est
                bien 1998 ? »).
              </p>

              <h2 id="raisonnement">Ce que change le « raisonnement »</h2>
              <p>
                Certains modèles produisent, avant de répondre, une série de tokens internes :
                décomposition du problème, essais, vérification. C&apos;est ce qu&apos;on appelle le
                raisonnement. Sur une équation, un algorithme ou un plan à plusieurs étapes, le
                gain est net. Sur une reformulation, il est nul.
              </p>
              <p>
                Le point à comprendre est économique : ces tokens de réflexion sont facturés comme
                de la sortie, et ils peuvent représenter plusieurs milliers de tokens pour une
                réponse de dix lignes. Un modèle affiché à 20 dollars le million de tokens de
                sortie peut donc coûter plus cher, sur une tâche de réflexion, qu&apos;un modèle à
                40 dollars qui répond directement. Le bon réflexe est de mesurer, tâche par tâche.
              </p>

              <h2 id="open">Modèles ouverts, modèles fermés, et taille</h2>
              <p>
                Un modèle <strong>fermé</strong> s&apos;utilise via une interface ou une API : vous
                ne voyez que l&apos;entrée et la sortie. Un modèle <strong>ouvert</strong> (souvent
                appelé open weights) peut être téléchargé et exécuté sur vos machines : vous
                contrôlez où vont les données, mais vous portez l&apos;infrastructure, les mises à
                jour et la qualité de service.
              </p>
              <p>
                La taille, exprimée en milliards de paramètres, est un indicateur trompeur. Un
                petit modèle récent, entraîné sur des données mieux filtrées, peut battre un gros
                modèle de deux ans sur une tâche étroite, pour un coût très inférieur. Ce qui
                compte en pratique : la qualité sur <em>votre</em> tâche, le coût par mille
                exécutions, la latence, et les garanties contractuelles.
              </p>

              <h2 id="consequences">Cinq conséquences pour un usage professionnel</h2>
              <ol>
                <li>
                  <strong>Le contexte fait la qualité.</strong> Un modèle moyen avec vos documents,
                  vos tarifs et votre ton bat un modèle haut de gamme laissé sans rien.
                </li>
                <li>
                  <strong>La vérification reste humaine.</strong> Sur un chiffre, une clause, un
                  nom propre, personne ne peut déléguer la responsabilité à un modèle.
                </li>
                <li>
                  <strong>Le coût se compte en tokens, pas en abonnement.</strong> Tant que vous
                  restez dans une interface, l&apos;abonnement gagne. Dès que vous automatisez,
                  c&apos;est le volume qui décide.
                </li>
                <li>
                  <strong>Un prompt est une donnée.</strong> Tout ce que vous collez sort de votre
                  ordinateur : c&apos;est un choix de confidentialité, pas un détail technique.
                </li>
                <li>
                  <strong>Le modèle est remplaçable.</strong> Une intégration saine sépare la
                  logique métier du fournisseur, sinon chaque changement de modèle devient une
                  réécriture.
                </li>
              </ol>

              <Faq items={faqItems} />

              <p>
                Pour la suite logique : ce qu&apos;est un agent et pourquoi il agit au lieu de
                répondre, dans{" "}
                <Link href={routes.guideAgentIA}>une IA, un agent : quelle différence</Link>. Pour
                choisir un outil concret, voir{" "}
                <Link href={routes.guideQuelleIA}>le comparatif par usage</Link>. Et si vous voulez
                brancher un modèle sur vos propres données, la prestation{" "}
                <Link href={routes.agentsIa}>agents IA et automatisation</Link> décrit le cadre.
              </p>

              <IaSerie current={routes.guideCommentFonctionneIA} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
