/**
 * /guides/utiliser-chatgpt-claude-gemini : prise en main, dix cas concrets,
 * prompts copiables, erreurs fréquentes.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { IaSerie } from "@/components/pages/IaSerie";
import { routes } from "@/lib/routes";
import styles from "./IaPage.module.css";

export const pageMeta = {
  title: "Utiliser ChatGPT, Claude et Gemini",
  description:
    "Prise en main des trois assistants, dix cas concrets pour une TPE avec prompts à copier, méthode de demande en six blocs et erreurs qui gâchent tout.",
};

export const aeo = {
  question: "Comment bien utiliser ChatGPT, Claude ou Gemini au travail ?",
  answer:
    "La méthode est la même sur les trois outils : donner un rôle, fournir le contexte réel (documents, chiffres, public), dire la tâche, poser les contraintes, imposer le format, et vérifier. Un prompt utile fait cinq à dix lignes, pas une phrase. La différence entre un gain de temps réel et une réécriture complète tient à trois éléments : un exemple de ce que vous considérez comme bon, les informations que le modèle ne peut pas deviner, et une consigne de sortie précise.",
};

export const faqItems = [
  {
    question: "Lequel des trois est le plus facile à prendre en main ?",
    answer:
      "Les trois interfaces se ressemblent : une zone de texte, un historique de conversations, des réglages de personnalisation. ChatGPT propose le plus d'extensions et de mémoire de projet, Claude est le plus lisible sur les documents longs et les textes structurés, Gemini est le plus intégré si vous vivez dans Gmail et Docs. Le bon choix se fait sur votre écosystème, pas sur un classement.",
  },
  {
    question: "Faut-il écrire des prompts longs ?",
    answer:
      "Utile ne veut pas dire long. Un bon prompt contient ce que le modèle ne peut pas deviner : pour qui, dans quel but, avec quelles contraintes, sous quelle forme. Cela tient souvent en cinq lignes. Au-delà de quinze lignes, découpez en plusieurs échanges : la qualité baisse quand trop de consignes se contredisent dans un même message.",
  },
  {
    question: "Comment vérifier une réponse sans y passer une heure ?",
    answer:
      "Quatre réflexes suffisent dans la plupart des cas : demander la source de chaque chiffre, faire reformuler la réponse en trois points pour voir si le raisonnement tient, poser la même question autrement dans un nouveau fil pour comparer, et relire ce qui engage l'entreprise (prix, délais, mentions légales). Sur un sujet sensible, la vérification se fait dans le document d'origine, pas dans le chat.",
  },
  {
    question: "Peut-on copier-coller des documents clients ?",
    answer:
      "Cela dépend de l'offre et de votre cadre interne. Un document public ou un devis type, oui. Un contrat nominatif, un dossier de paie, une pièce d'identité, non, sauf offre entreprise avec accord de sous-traitance et engagement de non-entraînement. Le repère simple : si vous ne l'enverriez pas par e-mail à un prestataire sans réfléchir, ne le collez pas dans un chat grand public.",
  },
  {
    question: "Les conversations sont-elles conservées ?",
    answer:
      "En général oui, pour l'historique et parfois pour l'amélioration du service, avec des réglages de désactivation variables selon l'offre et le pays. Trois gestes : désactiver l'usage des échanges pour l'entraînement quand l'option existe, supprimer les conversations sensibles, et utiliser un compte professionnel distinct du compte personnel.",
  },
  {
    question: "Quel abonnement pour une équipe de trois personnes ?",
    answer:
      "Trois abonnements individuels, pas un compte partagé : la traçabilité et la confidentialité y gagnent, et le coût reste inférieur à une offre entreprise. Les offres équipe deviennent intéressantes au-delà de cinq à dix personnes, ou dès qu'il faut une administration centrale, des restrictions de partage et un contrat de sous-traitance.",
  },
];

const CAS = [
  {
    titre: "Relancer un devis sans réponse",
    prompt:
      "Tu écris pour un studio de design à Paris. Rédige une relance de 90 mots maximum à un client qui a reçu un devis il y a 12 jours sans réponse. Ton : direct, sans pression, une seule question à la fin. Ne rappelle pas le prix, ne promets aucune remise. Termine par une phrase qui propose un appel de 10 minutes.",
  },
  {
    titre: "Répondre à un avis négatif",
    prompt:
      "Voici un avis client mécontent (collé ci-dessous). Rédige une réponse publique de 80 mots : reconnaître le problème sans se justifier, proposer une solution concrète, inviter à poursuivre en message privé. Aucune formule creuse du type « votre satisfaction est notre priorité ». Ne contredis jamais un fait précis.",
  },
  {
    titre: "Écrire une fiche produit",
    prompt:
      "À partir de ces caractéristiques techniques (collées ci-dessous), écris une fiche produit de 150 mots pour un site e-commerce : un titre de 60 caractères, trois paragraphes (usage, matière, entretien), cinq puces. N'invente aucune caractéristique. Si une information manque, écris [À COMPLÉTER] au lieu de supposer.",
  },
  {
    titre: "Transformer des notes en compte rendu",
    prompt:
      "Voici mes notes brutes de réunion. Produis un compte rendu en trois parties : décisions prises, actions avec responsable et échéance, points en suspens. Chaque action doit être formulée à l'infinitif. Si un responsable n'est pas nommé, écris [À DÉFINIR]. Ne rajoute aucune décision qui n'est pas dans les notes.",
  },
  {
    titre: "Rédiger une offre d'emploi",
    prompt:
      "Rédige une offre pour un poste de [intitulé] dans une entreprise de [taille] à [ville]. Structure : le problème que la personne vient résoudre, trois missions concrètes, ce qu'on attend vraiment, ce qu'on offre en conditions réelles (pas d'avantages flous). 250 mots. Ton humain, aucune mention de « famille » ni de « rockstar ».",
  },
  {
    titre: "Préparer un post LinkedIn",
    prompt:
      "À partir de ce projet (détails collés ci-dessous), écris un post LinkedIn de 150 mots : une accroche concrète en première ligne, un constat de métier, ce qu'on a fait, ce que ça a changé. Pas de hashtag en milieu de texte, pas de « je suis ravi de partager ». Termine par une question ouverte.",
  },
  {
    titre: "Analyser un contrat avant signature",
    prompt:
      "Voici un contrat (collé ci-dessous). Résume en dix points, en séparant : obligations de chaque partie, délais, conditions de paiement, pénalités, sortie. Cite la clause exacte pour chaque point. Signale en gras les trois formulations qui te semblent défavorables au client. Ne donne aucun avis juridique : liste ce qu'un avocat devrait regarder.",
  },
  {
    titre: "Traduire et adapter un contenu",
    prompt:
      "Traduis ce texte en anglais britannique pour un site de marque. Contraintes : garder un ton sobre, ne pas traduire les noms propres, adapter les unités et les dates au format local. Livre deux versions : une fidèle, une plus libre pour une page d'accueil. Liste à part les expressions difficiles à transplanter.",
  },
  {
    titre: "Construire un plan de prospection",
    prompt:
      "Contexte : [activité], [zone], [taille]. Construis un plan de prospection sur 4 semaines : cible prioritaire, proposition de valeur en une phrase, trois canaux classés par effort, séquences de messages (court, sans pièce jointe au premier contact), et un indicateur de suivi par semaine. Reste réaliste pour une personne seule, 2 heures par jour.",
  },
  {
    titre: "Préparer un brief créatif",
    prompt:
      "Tu es directeur de création. À partir de ces éléments (client, offre, public, budget), prépare un brief en une page : le problème, l'idée directrice en une phrase, trois territoires visuels, ce qu'il faut éviter, les livrables et le calendrier. Pose-moi cinq questions avant de proposer si une information te semble manquer.",
  },
];

export function UtiliserIA() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Utiliser ChatGPT,
              <br />
              Claude et <span className={styles.accent}>Gemini</span>
            </h1>
            <p className="intro">
              Les trois outils se prennent en main en une heure. Ce qui prend plus de temps, c&apos;est
              d&apos;écrire des demandes qui donnent un résultat utilisable. Voici la méthode en six
              blocs, dix cas concrets avec le prompt à copier, et les erreurs qui font perdre tout
              le bénéfice.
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
              <a href="#interface">Les interfaces</a>
              <a href="#methode">Six blocs</a>
              <a href="#cas">Dix cas concrets</a>
              <a href="#verifier">Vérifier</a>
              <a href="#erreurs">Douze erreurs</a>
              <a href="#mesure">Mesurer</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="prose">
              <h2 id="interface">Ce que vous avez sous les yeux</h2>
              <p>
                Les trois assistants partagent la même structure : une zone de saisie, un
                historique, la possibilité de joindre des fichiers, et des réglages de
                personnalisation. Ce qui change, ce sont les à-côtés.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    Ce que chaque interface apporte en plus, au 8 décembre 2026.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Outil</th>
                      <th scope="col">Point fort de l&apos;interface</th>
                      <th scope="col">À essayer en premier</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">ChatGPT</th>
                      <td>Projets, mémoire, extensions (fichiers, tableurs, agenda)</td>
                      <td>Un projet par client, avec les documents du client dedans</td>
                    </tr>
                    <tr>
                      <th scope="row">Claude</th>
                      <td>Documents longs, textes structurés, artefacts de travail</td>
                      <td>Un contrat de 30 pages collé d&apos;un coup, avec questions ciblées</td>
                    </tr>
                    <tr>
                      <th scope="row">Gemini</th>
                      <td>Gmail, Docs, Sheets, Drive, contexte très long</td>
                      <td>Résumer un fil de 40 e-mails et proposer une réponse</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Un conseil qui vaut pour les trois : créez un espace par sujet durable (un client,
                un projet) plutôt qu&apos;une conversation fourre-tout. La mémoire de travail d&apos;un
                modèle est limitée, et un fil propre donne de meilleures réponses qu&apos;un fil de
                trois cents messages.
              </p>

              <h2 id="methode">La méthode en six blocs</h2>
              <p>
                Un prompt utilisable répond à six questions. Dans l&apos;ordre, cela donne une
                demande que le modèle peut réellement exécuter.
              </p>
              <ol>
                <li>
                  <strong>Rôle.</strong> « Tu écris pour… », « Tu es… ». Cela fixe le niveau de
                  langue et le point de vue.
                </li>
                <li>
                  <strong>Contexte.</strong> Qui lit, dans quel but, avec quelles informations.
                  C&apos;est le bloc le plus souvent absent, et le plus déterminant.
                </li>
                <li>
                  <strong>Tâche.</strong> Un seul verbe d&apos;action : rédige, résume, compare,
                  classe, réécris.
                </li>
                <li>
                  <strong>Contraintes.</strong> Longueur, ton, ce qu&apos;il ne faut pas faire, les
                  faits à ne pas inventer.
                </li>
                <li>
                  <strong>Format.</strong> Nombre de paragraphes, tableau, liste, titre de 60
                  caractères. Sans format, vous obtiendrez le format par défaut du modèle.
                </li>
                <li>
                  <strong>Vérification.</strong> « Cite la source », « écris [MANQUANT] si
                  l&apos;information n&apos;est pas dans le texte », « pose-moi des questions avant de
                  commencer ».
                </li>
              </ol>
              <p>
                Le sixième bloc est celui qui change le plus la qualité perçue. Un modèle autorisé à
                dire « il manque ceci » arrête d&apos;inventer. C&apos;est particulièrement vrai sur
                les devis, les fiches produits et les résumés de contrats.
              </p>

              <h2 id="cas">Dix cas concrets, prompts à copier</h2>
              <p>
                Ces prompts fonctionnent sur les trois outils. Remplacez les crochets par vos
                informations, et gardez le bloc de vérification : c&apos;est lui qui évite les
                inventions.
              </p>
              {CAS.map((cas, index) => (
                <div key={cas.titre} className={styles.cas}>
                  <h3 className={styles.casTitre}>
                    <span className={styles.casNum}>{String(index + 1).padStart(2, "0")}</span>
                    {cas.titre}
                  </h3>
                  <pre className={styles.prompt}>{cas.prompt}</pre>
                </div>
              ))}

              <h2 id="verifier">Quatre réflexes de vérification</h2>
              <ol>
                <li>
                  <strong>Demander la source.</strong> Sur un chiffre, une date, une citation :
                  « d&apos;où vient ce chiffre ? ». Sans source dans le contexte fourni, considérez
                  que c&apos;est une hypothèse.
                </li>
                <li>
                  <strong>Faire reformuler.</strong> « Résume ta réponse en trois points. » Si le
                  raisonnement ne tient pas en trois points, il ne tient pas.
                </li>
                <li>
                  <strong>Comparer dans un nouveau fil.</strong> Posez la même question sans
                  historique : deux réponses divergentes signalent un point fragile.
                </li>
                <li>
                  <strong>Relire ce qui engage.</strong> Prix, délais, mentions légales, chiffres
                  publiés : la vérification se fait dans le document d&apos;origine.
                </li>
              </ol>

              <h2 id="erreurs">Les douze erreurs qui gâchent tout</h2>
              <ul>
                <li>Écrire « fais-moi un texte » sans dire pour qui.</li>
                <li>Demander quatre choses dans un seul message.</li>
                <li>Ne pas joindre le document de référence et espérer que le modèle le connaisse.</li>
                <li>Accepter la première réponse sans jamais demander de variante.</li>
                <li>Copier-coller une réponse sans relire les noms propres.</li>
                <li>Utiliser un compte partagé à plusieurs.</li>
                <li>Coller des données sensibles dans une offre grand public.</li>
                <li>Laisser la conversation dériver sur cinquante messages sans la relancer.</li>
                <li>Croire que le modèle se souvient du projet de la semaine dernière.</li>
                <li>Demander un chiffre précis sans fournir la donnée.</li>
                <li>Garder un prompt qui ne marche pas au lieu de le réécrire.</li>
                <li>Ne jamais mesurer le temps gagné, donc ne jamais savoir si ça vaut le coup.</li>
              </ul>

              <h2 id="mesure">Mesurer le gain, sinon rien</h2>
              <p>
                Une heure par semaine suffit pour savoir si l&apos;outil rapporte. Prenez une tâche
                répétitive, chronométrez-la avant, chronométrez-la après avec l&apos;IA en comptant
                la relecture. Si le gain net est inférieur à vingt pour cent, le problème est dans
                la méthode, pas dans le modèle : contexte trop pauvre, format non imposé, ou
                relecture trop lourde parce que la demande était trop vague.
              </p>

              <Faq items={faqItems} />

              <p>
                Pour comprendre ce qui se passe derrière, voir{" "}
                <Link href={routes.guideCommentFonctionneIA}>comment fonctionne une IA</Link>. Pour
                le cadre en entreprise,{" "}
                <Link href={routes.guideIAPourEntreprise}>quelle IA pour mon entreprise</Link>. Et
                pour un accompagnement, la prestation{" "}
                <Link href={routes.agentsIa}>agents IA et automatisation</Link>.
              </p>

              <IaSerie current={routes.guideUtiliserIA} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
