/**
 * /guides/glossaire-ia : quarante termes définis sans jargon, groupés par usage.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { IaSerie } from "@/components/pages/IaSerie";
import { routes } from "@/lib/routes";
import styles from "./IaPage.module.css";

export const pageMeta = {
  title: "Glossaire de l'IA en 40 termes",
  description:
    "Token, contexte, hallucination, RAG, MCP, agent, fine-tuning, AI Act : quarante termes d'intelligence artificielle définis simplement, avec l'usage réel.",
};

export const aeo = {
  question: "Quels sont les termes d'IA qu'il faut vraiment connaître ?",
  answer:
    "Quatre familles suffisent pour lire un devis ou une documentation sans se faire avoir. Le modèle : token, paramètre, fenêtre de contexte, hallucination, date de coupure. La demande : prompt, prompt système, exemple, format de sortie. Les agents : outil, appel de fonction, RAG, embedding, mémoire, MCP, garde-fou. L'économie et le droit : API, coût par token, fine-tuning, RGPD, accord de sous-traitance, AI Act. Le reste est du vocabulaire marketing.",
};

export const faqItems = [
  {
    question: "Quelle différence entre paramètre et token ?",
    answer:
      "Un token est une unité de texte, côté entrée et sortie. Un paramètre est une valeur numérique interne au modèle, apprise pendant l'entraînement et figée ensuite. Un modèle de 70 milliards de paramètres contient 70 milliards de nombres ; il traite en revanche des milliers de tokens par seconde. Les deux chiffres sont souvent mélangés dans le discours commercial.",
  },
  {
    question: "Fine-tuning ou RAG : que choisir ?",
    answer:
      "Le RAG sert à donner des connaissances qui changent (catalogue, tarifs, procédures) : on indexe des documents et on les injecte à la question. Le fine-tuning sert à changer un comportement stable (format de sortie, ton, style de raisonnement). Pour 90 % des besoins d'entreprise, le RAG suffit et se met à jour sans réentraînement.",
  },
  {
    question: "Qu'est-ce qu'une hallucination, précisément ?",
    answer:
      "Une sortie plausible mais fausse, présentée avec assurance : un chiffre inventé, une référence bibliographique qui n'existe pas, une clause attribuée au mauvais article. Ce n'est pas un bug ponctuel mais la conséquence du fonctionnement statistique du modèle, qui produit la suite la plus probable et non la plus vraie.",
  },
  {
    question: "Un embedding, c'est quoi ?",
    answer:
      "Une suite de nombres qui représente le sens d'un texte. Deux phrases qui parlent de la même chose sans employer les mêmes mots ont des embeddings proches. C'est la base de la recherche sémantique et du RAG : on retrouve les passages utiles par le sens, pas par mots-clés exacts.",
  },
  {
    question: "Que veut dire « modèle ouvert » ?",
    answer:
      "Que les poids du modèle sont téléchargeables et exécutables sur vos machines, souvent sous une licence qui impose des conditions. Ce n'est pas la même chose que « logiciel libre » : les données d'entraînement ne sont pas toujours publiées, et les licences varient. L'intérêt principal est la maîtrise de l'hébergement des données.",
  },
  {
    question: "Pourquoi parle-t-on de « contexte » plutôt que de mémoire ?",
    answer:
      "Parce qu'un modèle n'a pas de mémoire persistante : à chaque réponse, il ne voit que ce qu'on lui remet dans sa fenêtre de contexte (instructions, historique, documents). Ce qui ressemble à de la mémoire est soit du texte réinjecté, soit un dispositif externe (base de données, RAG) qui va rechercher l'information avant la réponse.",
  },
];

type Terme = { terme: string; sigle?: string; definition: string };

const GROUPE_MODEL: Terme[] = [
  {
    terme: "Modèle de langage",
    sigle: "LLM",
    definition:
      "Programme entraîné sur d'immenses corpus de texte pour prédire le token suivant. Il produit du texte, du code, des tableaux, et répond en langage naturel.",
  },
  {
    terme: "Token",
    definition:
      "Morceau de mot, unité de découpage et de facturation. En français, comptez 3 à 4 caractères par token, soit environ 0,75 mot.",
  },
  {
    terme: "Paramètre",
    definition:
      "Valeur numérique interne du modèle, ajustée pendant l'entraînement puis figée. La taille d'un modèle s'exprime en milliards de paramètres.",
  },
  {
    terme: "Entraînement",
    definition:
      "Phase longue et coûteuse où le modèle ajuste ses paramètres sur des données. C'est là que se construisent les connaissances générales, pas à l'usage.",
  },
  {
    terme: "Inférence",
    definition:
      "L'usage du modèle une fois entraîné : chaque réponse est une inférence, facturée en tokens d'entrée et de sortie.",
  },
  {
    terme: "Date de coupure",
    sigle: "cutoff",
    definition:
      "Date au-delà de laquelle le modèle n'a rien appris. Elle est publiée par chaque éditeur, et tout événement plus récent nécessite une recherche web.",
  },
  {
    terme: "Fenêtre de contexte",
    definition:
      "Quantité maximale de tokens que le modèle peut prendre en compte en une fois : instructions, historique, documents, réponse en cours. Au-delà, le début sort du champ.",
  },
  {
    terme: "Hallucination",
    definition:
      "Sortie plausible mais fausse, énoncée avec assurance : chiffre inventé, source inexistante, mauvaise attribution. Conséquence directe du fonctionnement statistique.",
  },
  {
    terme: "Température",
    definition:
      "Réglage qui rend la sortie plus prévisible (proche de 0) ou plus variée (proche de 1). Utile pour créer, à éviter pour extraire des données.",
  },
  {
    terme: "Multimodal",
    definition:
      "Modèle capable de traiter plusieurs formats : texte, image, audio, parfois vidéo. Il ne « voit » pas comme un humain, il convertit en tokens.",
  },
  {
    terme: "Modèle ouvert",
    sigle: "open weights",
    definition:
      "Modèle dont les poids sont téléchargeables et exécutables localement. À ne pas confondre avec logiciel libre : la licence et les données d'entraînement varient.",
  },
  {
    terme: "Distillation",
    definition:
      "Technique qui consiste à entraîner un petit modèle à imiter un gros. Résultat : plus rapide et moins cher, un peu moins bon sur les cas complexes.",
  },
  {
    terme: "Quantification",
    definition:
      "Réduction de la précision des paramètres pour faire tourner un modèle sur moins de mémoire. Un modèle quantifié perd un peu en qualité mais coûte beaucoup moins.",
  },
];

const GROUPE_PROMPT: Terme[] = [
  {
    terme: "Prompt",
    definition:
      "Tout ce que vous envoyez au modèle : instruction, contexte, documents, exemples. Ce n'est pas une question, c'est une commande avec son cahier des charges.",
  },
  {
    terme: "Prompt système",
    definition:
      "Instruction posée en amont de la conversation, qui fixe le rôle, le ton et les limites. Elle a plus de poids qu'un message ordinaire et sert de cadre permanent.",
  },
  {
    terme: "Exemple",
    sigle: "few-shot",
    definition:
      "Donner un ou plusieurs exemples de ce que vous attendez. C'est le moyen le plus rapide d'obtenir un format et un ton justes, sans expliquer dix règles.",
  },
  {
    terme: "Format de sortie",
    definition:
      "Structure imposée à la réponse : tableau, JSON, liste de puces, nombre de caractères. Sans format, le modèle choisit le sien.",
  },
  {
    terme: "Raisonnement",
    sigle: "chain of thought",
    definition:
      "Consiste à faire produire au modèle des étapes intermédiaires avant la réponse. Améliore les tâches à plusieurs étapes, coûte plus cher en tokens de sortie.",
  },
  {
    terme: "Injection de prompt",
    definition:
      "Attaque où un texte piégé, glissé dans un document ou une page web, détourne les instructions du modèle. Risque réel dès qu'un agent lit des sources externes.",
  },
  {
    terme: "Jailbreak",
    definition:
      "Contournement des garde-fous d'un modèle par une formulation détournée. Sans intérêt pour un usage professionnel, mais à connaître pour l'audit d'un agent exposé au public.",
  },
  {
    terme: "Température zéro",
    definition:
      "Réglage qui pousse le modèle vers la sortie la plus probable à chaque étape. Utile pour classer, extraire et normaliser, au prix d'une certaine répétitivité.",
  },
];

const GROUPE_AGENT: Terme[] = [
  {
    terme: "Agent",
    definition:
      "Programme qui reçoit un objectif, choisit des étapes, appelle des outils, vérifie le résultat et boucle jusqu'à l'objectif ou une limite.",
  },
  {
    terme: "Outil",
    sigle: "tool",
    definition:
      "Fonction que le modèle peut demander à exécuter : lire une base, envoyer un e-mail, chercher sur le web. Le modèle ne l'exécute pas lui-même, il en fait la demande.",
  },
  {
    terme: "Appel de fonction",
    sigle: "function calling",
    definition:
      "Mécanisme par lequel le modèle renvoie une intention structurée (nom de fonction, paramètres) que le programme exécute. C'est la brique de base d'un agent.",
  },
  {
    terme: "RAG",
    definition:
      "Génération augmentée par la recherche : on retrouve les passages pertinents dans vos documents, on les place dans le contexte, puis on génère la réponse. Ancrage et sources citables.",
  },
  {
    terme: "Embedding",
    definition:
      "Représentation d'un texte sous forme de nombres, qui capture son sens. Deux textes proches par le sens ont des embeddings proches, même sans mots communs.",
  },
  {
    terme: "Base vectorielle",
    definition:
      "Base de données optimisée pour retrouver les embeddings les plus proches d'une requête. Le moteur du RAG, en pratique.",
  },
  {
    terme: "Mémoire",
    definition:
      "Dispositif externe qui conserve des informations entre deux exécutions : préférences, décisions passées, résumés. Ce n'est jamais le modèle qui retient, c'est le programme autour.",
  },
  {
    terme: "MCP",
    definition:
      "Model Context Protocol : standard ouvert publié par Anthropic en novembre 2024, hébergé depuis décembre 2025 par la Linux Foundation. Il normalise le branchement d'un modèle sur des outils et des données.",
  },
  {
    terme: "Multi-agents",
    definition:
      "Architecture où plusieurs agents spécialisés se coordonnent (veille, rédaction, relecture). Puissant sur les chaînes longues, coûteux et difficile à déboguer.",
  },
  {
    terme: "Orchestrateur",
    definition:
      "Programme qui distribue le travail entre agents ou modèles et contrôle l'enchaînement. C'est lui qui décide qui fait quoi, pas le modèle.",
  },
  {
    terme: "Garde-fou",
    sigle: "guardrail",
    definition:
      "Limite imposée à un agent : droits restreints, validation humaine, plafond de coût, nombre d'itérations, journal des actions. Sans garde-fou, pas de production.",
  },
  {
    terme: "Human in the loop",
    definition:
      "Validation humaine insérée à une étape clé : envoi, paiement, publication. C'est la protection la plus efficace et la moins chère.",
  },
];

const GROUPE_ECO: Terme[] = [
  {
    terme: "API",
    definition:
      "Interface qui permet à un programme d'appeler un modèle. Facturation au token, sans interface graphique : c'est le mode des intégrations.",
  },
  {
    terme: "Coût par token",
    definition:
      "Prix d'entrée (ce que vous envoyez) et de sortie (ce que le modèle produit), par million de tokens. La sortie coûte en général trois à cinq fois plus cher que l'entrée.",
  },
  {
    terme: "Cache de prompt",
    definition:
      "Réduction du prix des tokens d'entrée déjà envoyés récemment. Intéressant quand un même document de référence est réutilisé à chaque appel.",
  },
  {
    terme: "Latence",
    definition:
      "Temps entre la demande et le début de la réponse. Dépend du modèle, de la longueur du contexte et de la charge. Un modèle « raisonneur » est plus lent.",
  },
  {
    terme: "Fine-tuning",
    definition:
      "Réentraînement d'un modèle sur vos exemples pour changer un comportement stable : format, ton, style de raisonnement. Ne remplace pas le RAG pour des connaissances qui changent.",
  },
  {
    terme: "Benchmark",
    definition:
      "Jeu de tests standardisé pour comparer des modèles. Utile comme repère, trompeur comme argument d'achat : il ne mesure pas votre tâche.",
  },
  {
    terme: "RGPD",
    definition:
      "Règlement européen sur les données personnelles. Il s'applique dès qu'un prompt contient un nom, un e-mail, un dossier client, quel que soit le fournisseur.",
  },
  {
    terme: "Accord de sous-traitance",
    sigle: "DPA",
    definition:
      "Contrat qui encadre le traitement de vos données par un prestataire. À exiger avant de confier des données personnelles à un outil d'IA.",
  },
  {
    terme: "AI Act",
    definition:
      "Règlement européen sur les systèmes d'IA. La majorité des dispositions s'applique depuis le 2 août 2026, dont les obligations de transparence ; le régime du haut risque s'applique à partir de décembre 2027.",
  },
  {
    terme: "Système à haut risque",
    definition:
      "Catégorie de l'AI Act pour les usages qui touchent à la sécurité ou aux droits fondamentaux : recrutement, notation, santé, éducation. Obligations renforcées, documentation et surveillance humaine.",
  },
];

const GROUPES: { id: string; titre: string; intro: string; termes: Terme[] }[] = [
  {
    id: "le-modele",
    titre: "Le modèle",
    intro: "Ce qui se passe à l'intérieur, et pourquoi les limites sont structurelles.",
    termes: GROUPE_MODEL,
  },
  {
    id: "la-demande",
    titre: "La demande",
    intro: "Comment on parle à un modèle, et ce qui fait la différence entre une réponse utilisable et un brouillon.",
    termes: GROUPE_PROMPT,
  },
  {
    id: "les-agents",
    titre: "Les agents",
    intro: "Quand le modèle agit au lieu de répondre, et ce qu'il faut autour pour que ça tienne.",
    termes: GROUPE_AGENT,
  },
  {
    id: "economie-droit",
    titre: "L'économie et le droit",
    intro: "Les mots qui apparaissent sur une facture, un contrat ou une note de conformité.",
    termes: GROUPE_ECO,
  },
];

export function GlossaireIA() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Glossaire
              <br />
              de l&apos;<span className={styles.accent}>IA</span>
            </h1>
            <p className="intro">
              Quarante termes, quatre familles, une définition utilisable et l&apos;usage réel
              derrière chacun. De quoi lire une documentation, un devis d&apos;intégration ou une
              note de conformité sans se faire enfumer par le vocabulaire.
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
              <a href="#le-modele">Le modèle</a>
              <a href="#la-demande">La demande</a>
              <a href="#les-agents">Les agents</a>
              <a href="#economie-droit">Économie et droit</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="prose">
              {GROUPES.map((groupe) => (
                <section key={groupe.titre} className={styles.groupe}>
                  <h2 id={groupe.id}>{groupe.titre}</h2>
                  <p className={styles.groupeIntro}>{groupe.intro}</p>
                  <dl className={styles.glossaire}>
                    {groupe.termes.map((item) => (
                      <div key={item.terme} className={styles.terme}>
                        <dt>
                          {item.terme}
                          {item.sigle ? <span className={styles.sigle}> ({item.sigle})</span> : null}
                        </dt>
                        <dd>{item.definition}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}

              <Faq items={faqItems} />

              <p>
                Pour voir ces termes en action, le plus simple est de commencer par{" "}
                <Link href={routes.guideCommentFonctionneIA}>comment fonctionne une IA</Link>, puis
                par <Link href={routes.guideAgentIA}>la différence entre une IA et un agent</Link>.
                Si un mot vous manque encore,{" "}
                <Link href={routes.contact}>écrivez-moi</Link> : il sera ajouté à cette page.
              </p>

              <IaSerie current={routes.guideGlossaireIA} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
