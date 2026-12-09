/**
 * /guides/quest-ce-qu-un-agent-ia : définition, anatomie, exemples, échecs.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { IaSerie } from "@/components/pages/IaSerie";
import { routes } from "@/lib/routes";
import styles from "./IaPage.module.css";

export const pageMeta = {
  title: "Une IA et un agent : la différence",
  description:
    "Un chatbot répond, un agent agit. Boucle, outils, mémoire, RAG, MCP, garde-fous : ce qu'est un agent IA, avec trois cas concrets et ses modes d'échec.",
};

export const aeo = {
  question: "Qu'est-ce qu'un agent IA, et en quoi diffère-t-il d'un chatbot ?",
  answer:
    "Un chatbot répond à une question dans une conversation. Un agent reçoit un objectif, décide lui-même des étapes, appelle des outils (recherche, base de données, messagerie, logiciel métier), observe le résultat, recommence si besoin, et s'arrête quand l'objectif est atteint ou qu'une limite est touchée. Trois signes le distinguent : il agit au lieu de seulement écrire, il boucle, et il décide de l'ordre de ses actions. C'est ce qui le rend utile, et ce qui impose des garde-fous : droits limités, validation humaine sur l'irréversible, journal des actions, plafond de coût.",
};

export const faqItems = [
  {
    question: "Un agent IA peut-il travailler tout seul la nuit ?",
    answer:
      "Techniquement oui, et c'est même son intérêt sur des tâches de veille ou de tri. Mais « tout seul » doit se lire « sans intervention », pas « sans contrôle » : il faut un journal de ce qu'il a fait, un plafond de dépense, des droits limités à ce dont il a besoin, et une liste d'actions qu'il n'a pas le droit de faire seul. Un agent qui peut envoyer un e-mail à un client sans validation est un incident qui attend son heure.",
  },
  {
    question: "Quelle différence entre automatisation classique et agent ?",
    answer:
      "Une automatisation classique suit un scénario fixe : si A alors B. Un agent choisit comment atteindre l'objectif, y compris quand la situation n'était pas prévue. C'est plus souple et moins prévisible. En pratique, la bonne architecture est hybride : un scénario fixe autour de l'agent, avec des étapes déterministes pour tout ce qui doit être fiable (calcul, enregistrement, facturation) et l'agent uniquement sur la partie qui demande du jugement.",
  },
  {
    question: "Qu'est-ce que le RAG, et pourquoi en parle-t-on partout ?",
    answer:
      "RAG signifie génération augmentée par la recherche. Au lieu de compter sur la mémoire du modèle, on indexe vos documents (PDF, base de connaissances, catalogue), on retrouve les passages pertinents pour la question, puis on les place dans le contexte avant de générer la réponse. Résultat : des réponses ancrées dans vos données, avec des sources citables, et une mise à jour immédiate quand un document change, sans réentraîner le modèle.",
  },
  {
    question: "Qu'est-ce que le MCP ?",
    answer:
      "Le Model Context Protocol est un standard ouvert publié par Anthropic en novembre 2024, désormais hébergé par la Linux Foundation. Il définit comment un modèle se branche sur des outils et des données extérieures (fichiers, base de données, CRM, CMS) de façon uniforme. Son intérêt pratique : un même connecteur sert à plusieurs modèles, et l'on évite de réécrire une intégration à chaque changement de fournisseur.",
  },
  {
    question: "Combien coûte un agent en production ?",
    answer:
      "Trois postes, pas un : les tokens (chaque étape renvoie le contexte, donc le coût croît vite), les outils (API tierces, requêtes de base), et le temps humain de surveillance et de correction. Un agent de relance de devis sur 200 dossiers par mois coûte quelques euros de tokens mais demande une demi-journée de contrôle mensuel. Le calcul honnête inclut toujours ce temps humain.",
  },
  {
    question: "Que faut-il tester avant de le laisser tourner ?",
    answer:
      "Vingt cas réels, dont cinq difficiles : un dossier incomplet, un doublon, un cas hors périmètre, un client mécontent, une donnée manquante. On mesure le taux de réussite sans intervention, le nombre d'actions à corriger, le coût par exécution et le temps de contrôle. Si le taux de réussite n'est pas nettement supérieur à ce qu'un humain ferait en une minute, l'agent n'est pas prêt.",
  },
];

export function AgentIA() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Une IA,
              <br />
              un <span className={styles.accent}>agent</span>
            </h1>
            <p className="intro">
              Tout le monde vend de l&apos;« agent IA », y compris pour un formulaire qui envoie un
              e-mail. Voici la définition qui tient, les trois signes qui distinguent un vrai agent
              d&apos;un chatbot bien habillé, comment il fonctionne sous le capot, et les quatre
              façons dont il échoue.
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
              <a href="#echelle">Quatre niveaux</a>
              <a href="#anatomie">Anatomie</a>
              <a href="#rag">Le RAG</a>
              <a href="#mcp">MCP</a>
              <a href="#exemple">Un cas concret</a>
              <a href="#echecs">Quatre échecs</a>
              <a href="#pas-automatiser">Ce qu&apos;on n&apos;automatise pas</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="prose">
              <h2 id="echelle">Quatre niveaux, du plus passif au plus autonome</h2>
              <p>
                Le mot agent est galvaudé. La seule distinction qui compte en pratique est le
                degré d&apos;autonomie : ce que la machine décide elle-même, et ce qu&apos;elle
                exécute sans qu&apos;on relise.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    La même demande, traitée à quatre niveaux : ce qui change, c&apos;est qui décide
                    des étapes.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Niveau</th>
                      <th scope="col">Ce qu&apos;il fait</th>
                      <th scope="col">Qui décide des étapes</th>
                      <th scope="col">Risque réel</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Chatbot</th>
                      <td>Répond à une question, sans mémoire ni action</td>
                      <td>Vous, à chaque message</td>
                      <td>Aucun, si vous relisez</td>
                    </tr>
                    <tr>
                      <th scope="row">Assistant outillé</th>
                      <td>Cherche sur le web, lit un fichier, produit un document</td>
                      <td>Vous, le modèle choisit seulement l&apos;outil</td>
                      <td>Erreur de lecture ou de source</td>
                    </tr>
                    <tr>
                      <th scope="row">Agent</th>
                      <td>Reçoit un objectif, boucle, utilise plusieurs outils, s&apos;arrête seul</td>
                      <td>Le modèle, dans un cadre défini</td>
                      <td>Action non voulue, coût qui dérape</td>
                    </tr>
                    <tr>
                      <th scope="row">Système multi-agents</th>
                      <td>Plusieurs agents spécialisés se coordonnent</td>
                      <td>Un orchestrateur, ou un protocole</td>
                      <td>Complexité, erreurs en cascade</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                La règle de lecture est simple : si vous devez écrire « continue » pour que ça
                avance, ce n&apos;est pas un agent. Si ça avance seul mais que vous ne savez pas ce
                qui a été fait, c&apos;est un agent sans garde-fou, ce qui est pire qu&apos;un
                chatbot.
              </p>

              <h2 id="anatomie">Anatomie d&apos;un agent</h2>
              <p>
                Un agent n&apos;est pas un modèle différent : c&apos;est un programme autour d&apos;un
                modèle. Six pièces, toujours les mêmes.
              </p>
              <ol>
                <li>
                  <strong>Un objectif.</strong> Formulé de façon vérifiable, avec un critère d&apos;arrêt :
                  « traiter les devis sans réponse depuis 7 jours », pas « aider au commercial ».
                </li>
                <li>
                  <strong>Un modèle.</strong> Celui qui réfléchit et choisit l&apos;étape suivante. Un
                  petit modèle suffit souvent pour router, un plus gros pour juger.
                </li>
                <li>
                  <strong>Des outils.</strong> Des fonctions que le modèle peut appeler : lire le
                  CRM, chercher un client, rédiger un brouillon, consulter un tarif. C&apos;est ce
                  qu&apos;on appelle le <em>function calling</em> : le modèle ne code pas, il demande
                  l&apos;exécution d&apos;une fonction connue.
                </li>
                <li>
                  <strong>Une mémoire.</strong> À court terme, l&apos;historique de l&apos;exécution en
                  cours. À long terme, une base de faits utiles : préférences d&apos;un client,
                  décisions passées, documents de référence.
                </li>
                <li>
                  <strong>Une boucle.</strong> Observer, décider, agir, vérifier, recommencer. C&apos;est
                  elle qui fait la différence avec un simple enchaînement d&apos;appels.
                </li>
                <li>
                  <strong>Des garde-fous.</strong> Droits limités, validation humaine sur les
                  actions irréversibles, journal des actions, plafond de coût et nombre maximum
                  d&apos;itérations.
                </li>
              </ol>

              <h2 id="rag">Le RAG, ou comment lui donner vos documents</h2>
              <p>
                Un modèle ne connaît pas votre catalogue, vos conditions générales ni vos tarifs.
                Deux solutions existent : les coller dans le prompt, ou les indexer. La seconde
                s&apos;appelle le <strong>RAG</strong> (génération augmentée par la recherche) et
                fonctionne en quatre temps.
              </p>
              <ol>
                <li>
                  On découpe vos documents en morceaux de quelques centaines de mots.
                </li>
                <li>
                  On transforme chaque morceau en une suite de nombres, un{" "}
                  <strong>embedding</strong>, qui représente son sens. Deux textes proches par le
                  sens ont des nombres proches, même sans mot en commun.
                </li>
                <li>
                  À la question, on cherche les morceaux dont l&apos;embedding est le plus proche,
                  comme on chercherait dans un index.
                </li>
                <li>
                  On place ces morceaux dans le contexte du modèle, avec la consigne de répondre
                  uniquement à partir d&apos;eux et de citer la source.
                </li>
              </ol>
              <p>
                L&apos;intérêt est double : la réponse s&apos;appuie sur des faits datés et
                vérifiables, et la mise à jour est immédiate. Changez un tarif dans le document, la
                réponse change, sans réentraîner quoi que ce soit. C&apos;est la brique la plus
                rentable de la plupart des projets d&apos;IA en entreprise, avant même de parler
                d&apos;agents.
              </p>
              <p>
                Le revers : un RAG mal réglé répond avec assurance à partir d&apos;un mauvais
                passage. La qualité vient du découpage, du nettoyage des documents et du nombre de
                passages récupérés. Ce sont des choix d&apos;ingénierie, pas des réglages magiques.
              </p>

              <h2 id="mcp">MCP : la prise standard</h2>
              <p>
                Brancher un modèle sur un outil a longtemps voulu dire écrire une intégration
                spécifique pour chaque fournisseur. Le <strong>Model Context Protocol</strong>,
                publié par Anthropic en novembre 2024 et hébergé depuis décembre 2025 par la Linux
                Foundation, a normalisé cette prise : un serveur MCP expose des outils et des
                données, et n&apos;importe quel client compatible peut s&apos;y connecter.
              </p>
              <p>
                Pour une PME, l&apos;intérêt est concret : un même connecteur à votre CRM, votre
                site ou vos fichiers peut servir avec plusieurs modèles, et changer de fournisseur
                ne signifie plus réécrire les branchements. C&apos;est aussi un point de vigilance
                sécurité : un serveur MCP mal configuré expose des outils à un modèle, donc à des
                erreurs. Il se traite comme une API : authentification, droits minimaux, journal.
              </p>

              <h2 id="exemple">Un agent concret, étape par étape</h2>
              <p>
                Objectif : relancer les devis sans réponse depuis sept jours, sans harceler un
                client qui a déjà répondu.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    La même tâche, avec un agent. Chaque étape produit une trace vérifiable.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Étape</th>
                      <th scope="col">Ce que fait l&apos;agent</th>
                      <th scope="col">Garde-fou</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1. Déclencheur</th>
                      <td>Liste les devis envoyés depuis 7 à 21 jours, sans réponse</td>
                      <td>Lecture seule sur le CRM</td>
                    </tr>
                    <tr>
                      <th scope="row">2. Vérification</th>
                      <td>Cherche un e-mail ou un appel récent dans l&apos;historique</td>
                      <td>Si trace de réponse, le dossier est écarté</td>
                    </tr>
                    <tr>
                      <th scope="row">3. Rédaction</th>
                      <td>Prépare une relance courte, personnalisée, dans le ton du studio</td>
                      <td>Aucun chiffre inventé, tarif repris du devis</td>
                    </tr>
                    <tr>
                      <th scope="row">4. Validation</th>
                      <td>Dépose les brouillons dans une file de relecture</td>
                      <td>Un humain valide, un par un, au premier mois</td>
                    </tr>
                    <tr>
                      <th scope="row">5. Envoi</th>
                      <td>Envoie les messages validés, marque la relance dans le CRM</td>
                      <td>Plafond de dix envois par jour, journal complet</td>
                    </tr>
                    <tr>
                      <th scope="row">6. Arrêt</th>
                      <td>Signale les cas ambigus au lieu de trancher</td>
                      <td>Trois itérations maximum par dossier</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Ce qui fait la valeur n&apos;est pas le texte généré, c&apos;est le tri, la
                vérification et la trace. Et ce qui évite l&apos;incident, c&apos;est le point 4 :
                au démarrage, l&apos;humain valide tout. On retire la validation quand le taux de
                réussite est prouvé, jamais avant.
              </p>

              <h2 id="echecs">Les quatre façons dont un agent échoue</h2>
              <ul>
                <li>
                  <strong>La boucle.</strong> Il ne trouve pas l&apos;information, réessaie, tourne
                  en rond. Parade : nombre d&apos;itérations plafonné et critère d&apos;arrêt
                  explicite.
                </li>
                <li>
                  <strong>Le mauvais outil.</strong> Il appelle la fonction de suppression au lieu
                  de la fonction d&apos;archivage. Parade : droits minimaux, pas de suppression
                  possible sans double validation.
                </li>
                <li>
                  <strong>L&apos;action hallucinée.</strong> Il affirme avoir envoyé le message alors
                  que l&apos;appel a échoué. Parade : l&apos;agent ne rapporte que ce que l&apos;outil a
                  réellement renvoyé, jamais ce qu&apos;il croit avoir fait.
                </li>
                <li>
                  <strong>La dérive de coût.</strong> Chaque étape renvoie tout le contexte, et le
                  prix d&apos;une exécution explose. Parade : plafond par exécution et par jour,
                  alerte au-delà d&apos;un seuil.
                </li>
              </ul>
              <p>
                Un agent qui n&apos;a pas de journal n&apos;est pas automatisable, il est
                indébogable. C&apos;est le premier critère à exiger d&apos;un prestataire : quelles
                actions, à quelle heure, avec quel outil, pour quel coût.
              </p>

              <h2 id="pas-automatiser">Ce qu&apos;on n&apos;automatise pas</h2>
              <p>
                Trois familles restent à l&apos;humain, non par prudence morale mais par
                rentabilité : ce qui engage l&apos;entreprise (signature, prix négocié, engagement
                contractuel), ce qui touche à une personne (sanction, refus, évaluation), et ce qui
                est difficile à annuler (envoi de masse, publication, paiement). Sur ces trois
                terrains, l&apos;agent prépare, l&apos;humain décide.
              </p>

              <Faq items={faqItems} />

              <p>
                Pour la mécanique du modèle sous l&apos;agent, voir{" "}
                <Link href={routes.guideCommentFonctionneIA}>comment fonctionne une IA</Link>. Pour
                savoir ce qui vaut le coup dans une TPE,{" "}
                <Link href={routes.guideIAPourEntreprise}>quelle IA pour mon entreprise</Link>. Et
                pour le cadre d&apos;un projet, la prestation{" "}
                <Link href={routes.agentsIa}>agents IA et automatisation</Link>.
              </p>

              <IaSerie current={routes.guideAgentIA} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
