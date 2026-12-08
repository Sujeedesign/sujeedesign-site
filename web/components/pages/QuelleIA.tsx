/**
 * Page /guides/quelle-ia-choisir.
 *
 * Guide de décision : comparatif GPT, Claude, Gemini, Grok, différence entre IA
 * et agent, choix pour une entreprise, méthode d'usage. Les prix sont ceux des
 * pages tarifaires officielles, relevés le 8 décembre 2026 ; ils changent vite,
 * la date est affichée dans le tableau et dans le texte.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { routes, serviceHref } from "@/lib/routes";
import styles from "./QuelleIA.module.css";

export const pageMeta = {
  title: "Quelle IA choisir : GPT, Claude, Gemini",
  description:
    "Comparatif GPT, Claude, Gemini et Grok : quel modèle pour quel usage, ce qu'est un agent IA, quelle IA pour une PME et comment bien s'en servir.",
};

export const aeo = {
  question: "Quelle IA choisir en 2026 ?",
  answer:
    "Il n'y a pas de meilleure IA dans l'absolu. Pour rédiger et structurer en français, Claude et GPT se disputent la première place. Pour travailler dans l'écosystème Google, Gemini est le plus intégré, avec un contexte d'un million de tokens. Pour le temps réel et les réseaux, Grok s'appuie sur X. Pour du code et des agents longs, Claude Opus et GPT-6 sont les plus utilisés. Le vrai critère reste la tâche, le coût par tâche et les données que vous acceptez de confier.",
};

const SOMMAIRE = [
  { href: "#comparatif", label: "Le comparatif" },
  { href: "#prix", label: "Ce que ça coûte" },
  { href: "#agent", label: "IA ou agent ?" },
  { href: "#entreprise", label: "Quelle IA pour mon entreprise" },
  { href: "#methode", label: "Comment bien s'en servir" },
  { href: "#limites", label: "Limites et risques" },
  { href: "#faq", label: "Questions fréquentes" },
];

export const faqItems = [
  {
    question: "GPT, Claude, Gemini ou Grok : lequel est le plus fort ?",
    answer:
      "Cela dépend de la tâche et de la semaine. Sur les benchmarks publics, les trois premiers se tiennent dans quelques points et l'ordre change à chaque sortie de modèle. Ce qui ne change pas : Claude reste très apprécié sur la rédaction longue et le code, GPT sur l'écosystème d'outils et la polyvalence, Gemini sur le contexte très long et l'intégration Google, Grok sur le temps réel et X. Un test sur vos propres documents vaut mieux que n'importe quel classement.",
  },
  {
    question: "Faut-il payer un abonnement ou passer par l'API ?",
    answer:
      "Un abonnement (autour de 8 à 25 € par mois) suffit pour une personne qui utilise l'IA tous les jours dans un navigateur. L'API devient intéressante dès qu'un traitement doit être automatisé, répété ou intégré à un site, et elle se facture au token consommé. Pour une TPE, l'ordre logique est : un abonnement pour tester un mois, puis l'API seulement sur une tâche identifiée et mesurée.",
  },
  {
    question: "Mes données servent-elles à entraîner les modèles ?",
    answer:
      "Cela dépend de l'offre, pas du modèle. Les offres grand public peuvent utiliser les conversations pour améliorer les produits selon les réglages et le pays, avec des options de refus. Les offres entreprise et les API s'accompagnent en général d'un contrat de sous-traitance et d'un engagement de non-entraînement sur vos contenus. Avant de confier des données clients, il faut vérifier trois choses : le contrat, la durée de conservation et la région de traitement.",
  },
  {
    question: "Une IA peut-elle remplacer un salarié ou un prestataire ?",
    answer:
      "Non, elle remplace des tâches, pas des responsabilités. Elle rédige un premier jet, résume un document, prépare une réponse, propose un plan. Elle ne signe pas, ne porte pas la relation client et ne répond pas d'une erreur. Le gain réel vient du temps de production, pas d'une suppression de poste : c'est un outil qui rend une personne plus rapide sur ce qu'elle sait déjà faire.",
  },
  {
    question: "Qu'est-ce qu'un agent IA, concrètement ?",
    answer:
      "C'est un programme qui reçoit un objectif, décide des étapes, appelle des outils (recherche web, base de données, envoi d'e-mail, code) et recommence jusqu'à un résultat ou une limite. La différence avec un chatbot tient à trois choses : il agit au lieu de répondre, il boucle, et il a besoin de garde-fous (droits limités, validation humaine, journal des actions).",
  },
  {
    question: "Et Mistral, pour une entreprise française ?",
    answer:
      "Mistral AI est le seul des grands acteurs à proposer une offre européenne avec hébergement et modèles ouverts, ce qui pèse dans un dossier RGPD ou un appel d'offres public. Ses modèles sont un cran en dessous des trois fronts américains sur les tâches les plus complexes, mais largement suffisants pour la rédaction, le résumé, l'extraction et les chatbots internes. Le bon réflexe : Mistral par défaut quand la donnée est sensible, un modèle américain quand la tâche exige le maximum.",
  },
];

export function QuelleIA() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Quelle IA choisir,{" "}
              <br />
              et <span className={styles.accent}>pour quoi faire</span>
            </h1>
            <p className="intro">
              GPT, Claude, Gemini, Grok : les quatre assistants se ressemblent en démonstration et
              divergent dès qu&apos;on travaille vraiment. Ce guide donne les usages où chacun est le
              meilleur, les prix réels, la différence entre une IA et un agent, et une méthode pour
              s&apos;en servir sans se tromper. Prix relevés le 8 décembre 2026 sur les pages
              tarifaires officielles.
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
                <h2 id="comparatif">Le comparatif, par usage et non par classement</h2>
                <p>
                  La question « quelle est la meilleure IA » n&apos;a pas de réponse stable. Les
                  modèles sortent tous les deux à trois mois, les écarts se jouent sur quelques
                  points de benchmark, et surtout un modèle excellent sur une tâche peut être médiocre
                  sur la suivante. La seule question utile est : quelle IA pour cette tâche, avec ce
                  budget et ces contraintes.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>
                      Usages courants et modèle à essayer en premier, au 8 décembre 2026.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Usage</th>
                        <th scope="col">À essayer d&apos;abord</th>
                        <th scope="col">Pourquoi</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Rédaction et structuration en français</th>
                        <td data-label="Modèle">Claude, puis GPT</td>
                        <td>Phrases tenues, capacité à suivre une charte de ton sur plusieurs pages</td>
                      </tr>
                      <tr>
                        <th scope="row">Code, refactorisation, agents de développement</th>
                        <td data-label="Modèle">Claude Opus, GPT-6</td>
                        <td>Les deux sont taillés pour les tâches longues avec outils et relecture</td>
                      </tr>
                      <tr>
                        <th scope="row">Documents très longs, contrats, rapports</th>
                        <td data-label="Modèle">Gemini</td>
                        <td>Contexte d&apos;un million de tokens sur les modèles 4, et intégration Google</td>
                      </tr>
                      <tr>
                        <th scope="row">Recherche d&apos;actualité, veille</th>
                        <td data-label="Modèle">GPT, Gemini, Grok</td>
                        <td>Recherche web native ; Grok reste le plus rapide sur X</td>
                      </tr>
                      <tr>
                        <th scope="row">Travail dans Gmail, Docs, Sheets</th>
                        <td data-label="Modèle">Gemini</td>
                        <td>C&apos;est le seul à vivre dans les outils Google au quotidien</td>
                      </tr>
                      <tr>
                        <th scope="row">Administratif et analyse de fichiers</th>
                        <td data-label="Modèle">GPT</td>
                        <td>Écosystème d&apos;extensions (Excel, Word, Drive) et mémoire de projet</td>
                      </tr>
                      <tr>
                        <th scope="row">Données sensibles, marché européen</th>
                        <td data-label="Modèle">Mistral, sinon offre entreprise</td>
                        <td>Hébergement européen et modèles ouverts, argument fort en conformité</td>
                      </tr>
                      <tr>
                        <th scope="row">Image et vidéo</th>
                        <td data-label="Modèle">Gemini, GPT</td>
                        <td>Génération et retouche intégrées aux deux écosystèmes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Deux remarques de terrain. D&apos;abord, la qualité perçue dépend beaucoup plus de
                  la précision de la demande que du modèle : un prompt vague donnera un résultat
                  vague sur le meilleur modèle du monde. Ensuite, la plupart des utilisateurs
                  professionnels finissent avec deux abonnements, pas un : un pour la rédaction et
                  l&apos;analyse, un pour l&apos;écosystème dans lequel ils travaillent déjà. C&apos;est
                  souvent moins cher qu&apos;un seul abonnement haut de gamme mal adapté.
                </p>
                <p>
                  Si vous hésitez encore, la méthode la plus fiable tient en une heure : prenez trois
                  de vos vrais documents, posez la même demande aux trois outils en version gratuite,
                  et gardez celui dont vous acceptez la sortie sans réécrire. Le classement public ne
                  sait rien de votre métier.
                </p>

                <h2 id="prix">Ce que ça coûte vraiment</h2>
                <p>
                  Il y a deux façons de payer, et elles ne servent pas à la même chose. L&apos;abonnement
                  donne un accès illimité ou plafonné dans une interface, pour une personne. L&apos;API
                  facture chaque token consommé, pour un programme. Une TPE commence presque toujours
                  par l&apos;abonnement, puis passe à l&apos;API sur une tâche précise.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>
                      Abonnements grand public, prix d&apos;appel relevés le 8 décembre 2026, hors
                      promotions et hors taxes selon les pays.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Service</th>
                        <th scope="col">Gratuit</th>
                        <th scope="col">Première offre payante</th>
                        <th scope="col">Offre haute</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">ChatGPT</th>
                        <td data-label="Gratuit">Oui</td>
                        <td data-label="Payant">Go à 8 € par mois, Plus à 23 €</td>
                        <td>Pro, sur devis ou paliers</td>
                      </tr>
                      <tr>
                        <th scope="row">Claude</th>
                        <td data-label="Gratuit">Oui</td>
                        <td data-label="Payant">Pro à 20 $ par mois, 17 $ en annuel</td>
                        <td>Max 100 $, Ultra 200 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Gemini</th>
                        <td data-label="Gratuit">Oui</td>
                        <td data-label="Payant">Google AI Plus à 4,99 $</td>
                        <td>AI Pro 19,99 $, Ultra 99,99 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Grok</th>
                        <td data-label="Gratuit">Oui</td>
                        <td data-label="Payant">Inclus dans X Premium+ à 30 $</td>
                        <td>Offres entreprise xAI</td>
                      </tr>
                      <tr>
                        <th scope="row">Mistral (Le Chat)</th>
                        <td data-label="Gratuit">Oui</td>
                        <td data-label="Payant">Pro à 14,99 $, Team à 24,99 $ par utilisateur</td>
                        <td>Enterprise, sur devis</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Côté API, la facture se lit en dollars par million de tokens, avec un prix
                  d&apos;entrée et un prix de sortie. Les modèles « raisonnement » consomment aussi des
                  tokens de réflexion, facturés comme de la sortie : un modèle à 20 $ le million peut
                  donc coûter plus cher qu&apos;un modèle à 40 $ qui réfléchit moins.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>
                      Prix API par million de tokens, modèles phares, relevés le 8 décembre 2026 sur
                      les documentations officielles. Entrée / sortie, en dollars.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Modèle</th>
                        <th scope="col">Contexte</th>
                        <th scope="col">Entrée</th>
                        <th scope="col">Sortie</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">GPT-6.2 Sol</th>
                        <td data-label="Contexte">court / long</td>
                        <td data-label="Entrée">2 $ / 4 $</td>
                        <td data-label="Sortie">10 $ / 15 $</td>
                      </tr>
                      <tr>
                        <th scope="row">GPT-6.2 Astra</th>
                        <td data-label="Contexte">court / long</td>
                        <td data-label="Entrée">8 $ / 16 $</td>
                        <td data-label="Sortie">40 $ / 60 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Claude Opus 5.5</th>
                        <td data-label="Contexte">1 M</td>
                        <td data-label="Entrée">4 $</td>
                        <td data-label="Sortie">20 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Claude Sonnet 5.5</th>
                        <td data-label="Contexte">1 M</td>
                        <td data-label="Entrée">2 $</td>
                        <td data-label="Sortie">10 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Claude Fable 5.2</th>
                        <td data-label="Contexte">1 M</td>
                        <td data-label="Entrée">8 $</td>
                        <td data-label="Sortie">40 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Gemini 4 Neon</th>
                        <td data-label="Contexte">1 M</td>
                        <td data-label="Entrée">3 $</td>
                        <td data-label="Sortie">15 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Gemini 4 Hydrogen</th>
                        <td data-label="Contexte">1 M</td>
                        <td data-label="Entrée">1,50 $</td>
                        <td data-label="Sortie">7,50 $</td>
                      </tr>
                      <tr>
                        <th scope="row">Grok 4.7</th>
                        <td data-label="Contexte">500 K</td>
                        <td data-label="Entrée">2 $</td>
                        <td data-label="Sortie">6 $</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Pour situer : une page A4 de texte fait environ 700 mots, soit 1 000 à 1 500 tokens.
                  Une demande de rédaction qui consomme 2 000 tokens d&apos;entrée et produit 1 500
                  tokens de sortie coûte, sur un modèle à 2 $ / 10 $, environ 0,02 $. À l&apos;échelle
                  d&apos;un site de 50 pages, on reste sous quelques euros. Ce n&apos;est pas le modèle
                  qui coûte cher : c&apos;est le temps humain de vérification, et les abonnements
                  empilés.
                </p>

                <h2 id="agent">Une IA, un agent : quelle différence</h2>
                <p>
                  Les deux mots sont employés à tort et à travers, y compris par les éditeurs. La
                  distinction est pourtant simple et elle décide de ce que vous pouvez confier à la
                  machine sans surveillance.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>Les quatre niveaux, du plus passif au plus autonome.</caption>
                    <thead>
                      <tr>
                        <th scope="col">Niveau</th>
                        <th scope="col">Ce qu&apos;il fait</th>
                        <th scope="col">Exemple</th>
                        <th scope="col">Risque</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Chatbot</th>
                        <td>Répond à une question, sans mémoire ni action</td>
                        <td>« Reformule ce paragraphe »</td>
                        <td>Aucun, si on relit</td>
                      </tr>
                      <tr>
                        <th scope="row">Assistant outillé</th>
                        <td>Cherche sur le web, lit un fichier, produit un document</td>
                        <td>« Résume ces 20 pages et sors un plan »</td>
                        <td>Erreur de lecture</td>
                      </tr>
                      <tr>
                        <th scope="row">Agent</th>
                        <td>Reçoit un objectif, décide des étapes, utilise des outils, boucle</td>
                        <td>« Qualifie ces 40 prospects et prépare les relances »</td>
                        <td>Action non voulue</td>
                      </tr>
                      <tr>
                        <th scope="row">Système multi-agents</th>
                        <td>Plusieurs agents spécialisés se coordonnent</td>
                        <td>Veille, rédaction, relecture, publication</td>
                        <td>Coût et complexité</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Un agent se reconnaît à trois signes : il <strong>agit</strong> (il écrit dans un
                  outil, pas seulement dans le chat), il <strong>boucle</strong> (il essaie, constate
                  l&apos;échec, recommence) et il <strong>décide</strong> de l&apos;ordre de ses
                  étapes. C&apos;est précisément ce qui le rend utile et ce qui impose des garde-fous :
                  des droits limités au strict nécessaire, une validation humaine sur les actions
                  irréversibles (envoi, paiement, suppression), un journal de ce qu&apos;il a fait, et
                  un plafond de coût par exécution.
                </p>
                <p>
                  Un agent sans garde-fou n&apos;est pas une avancée, c&apos;est une dette. La règle
                  simple : plus l&apos;action est difficile à annuler, plus la validation doit être
                  humaine. Lire et proposer, on automatise ; envoyer, publier et payer, on valide.
                </p>

                <h2 id="entreprise">Quelle IA pour mon entreprise</h2>
                <p>
                  Pour une TPE, un artisan ou un indépendant, le choix se joue moins sur le modèle que
                  sur trois questions de méthode. Voici la grille que nous utilisons en mission.
                </p>
                <ol>
                  <li>
                    <strong>Quelle tâche, combien d&apos;heures par semaine ?</strong> Si la tâche est
                    ponctuelle, un abonnement suffit. Si elle revient tous les jours et suit toujours
                    les mêmes étapes, elle mérite une automatisation.
                  </li>
                  <li>
                    <strong>Quelles données passent dans le prompt ?</strong> Un devis type, un
                    document public : aucun problème. Des données clients, un contrat, un fichier de
                    paie : il faut une offre avec contrat de sous-traitance et engagement de
                    non-entraînement, ou un modèle hébergé en Europe.
                  </li>
                  <li>
                    <strong>Qui relit ?</strong> Une IA qui rédige sans relecture produit une marque
                    qui parle comme tout le monde. La relecture est le vrai poste de coût, et c&apos;est
                    là que se joue la qualité finale.
                  </li>
                  <li>
                    <strong>Quel coût par tâche acceptez-vous ?</strong> Un abonnement à 23 € par mois
                    est rentable dès qu&apos;il fait gagner deux heures. Une API à 0,02 $ la page
                    n&apos;a de sens que si le reste du processus est automatisé.
                  </li>
                  <li>
                    <strong>Que fait-on des données existantes ?</strong> L&apos;IA ne connaît pas
                    votre catalogue, vos tarifs ni votre ton. Un assistant utile est un assistant
                    nourri de vos documents, pas un assistant générique.
                  </li>
                </ol>
                <div className="tableWrap">
                  <table>
                    <caption>Point de départ par profil, à ajuster après un mois d&apos;usage réel.</caption>
                    <thead>
                      <tr>
                        <th scope="col">Profil</th>
                        <th scope="col">Départ conseillé</th>
                        <th scope="col">Deuxième étape</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Artisan, commerce local</th>
                        <td>Un abonnement (Gemini ou ChatGPT) pour les devis, les mails et les fiches produits</td>
                        <td>Un agent de réponse aux avis et aux demandes entrantes</td>
                      </tr>
                      <tr>
                        <th scope="row">TPE de services</th>
                        <td>Claude ou ChatGPT Plus pour les propositions et les comptes rendus</td>
                        <td>Un assistant branché sur le CRM et la base de connaissances</td>
                      </tr>
                      <tr>
                        <th scope="row">E-commerce</th>
                        <td>Gemini ou ChatGPT pour les fiches produits et le service client</td>
                        <td>Génération de fiches à partir de la fiche technique, contrôle qualité humain</td>
                      </tr>
                      <tr>
                        <th scope="row">Studio, agence</th>
                        <td>Deux abonnements (rédaction + outil du quotidien)</td>
                        <td>Agents internes de brief, de veille et de contrôle</td>
                      </tr>
                      <tr>
                        <th scope="row">Données sensibles, secteur réglementé</th>
                        <td>Mistral ou offre entreprise avec hébergement UE</td>
                        <td>Déploiement privé et journalisation des accès</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Un mot sur la formation. La différence entre une équipe qui gagne du temps et une
                  équipe qui réécrit tout ne tient pas au modèle choisi, mais à trois heures de
                  méthode : ce qu&apos;on peut demander, ce qu&apos;on ne confie jamais, comment on
                  vérifie. C&apos;est exactement le sujet de la prestation{" "}
                  <Link href={routes.agentsIa}>agents IA et automatisation</Link> du studio.
                </p>

                <h2 id="methode">Comment bien utiliser GPT, Claude, Gemini</h2>
                <p>
                  La méthode est la même sur les trois outils. Elle tient en six éléments, dans cet
                  ordre : le rôle, le contexte, la tâche, les contraintes, le format, et la
                  vérification. La plupart des déceptions viennent d&apos;un prompt qui saute le
                  contexte et les contraintes.
                </p>
                <div className="tableWrap">
                  <table>
                    <caption>Un prompt vague et sa version utilisable.</caption>
                    <thead>
                      <tr>
                        <th scope="col">Ce qu&apos;on écrit souvent</th>
                        <th scope="col">Ce qui fonctionne</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">« Écris un post sur mon nouveau service »</th>
                        <td>
                          « Tu écris pour un studio de design à Paris qui parle à des dirigeants de
                          TPE. Rédige un post LinkedIn de 120 mots sur notre nouvelle offre de
                          direction artistique. Ton direct, pas de superlatif, une seule idée par
                          phrase, termine par une question concrète. Ne cite aucun chiffre. »
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">« Résume ce document »</th>
                        <td>
                          « Résume ce contrat en 10 points, en séparant obligations, délais et
                          pénalités. Cite la clause pour chaque point. Si une information manque,
                          écris MENTION ABSENTE plutôt que de supposer. »
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">« Corrige mon texte »</th>
                        <td>
                          « Corrige l&apos;orthographe et la ponctuation sans changer le style. Liste
                          à part les trois phrases que tu as hésité à modifier, avec la raison. »
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p>
                  Trois habitudes changent tout. <strong>Donner un exemple</strong> de ce que vous
                  considérez comme bon, plutôt que de décrire le style en dix adjectifs.{" "}
                  <strong>Demander la source</strong> quand le modèle cite un chiffre ou une date :
                  sans source vérifiable, considérez que c&apos;est une hypothèse. Enfin,{" "}
                  <strong>découper</strong> : un modèle qui fait quatre choses à la fois en fait
                  rarement une bien. Quatre échanges courts valent mieux qu&apos;un prompt de 800 mots.
                </p>

                <h2 id="limites">Limites et risques à garder en tête</h2>
                <p>
                  <strong>L&apos;hallucination.</strong> Un modèle produit une phrase plausible, pas
                  une phrase vraie. Sur un chiffre, une date, une référence juridique ou un nom, la
                  vérification n&apos;est pas optionnelle. C&apos;est particulièrement vrai sur les
                  sujets récents : la date de coupure des connaissances se situe autour de mi-2026
                  pour les modèles actuels, et la recherche web ne comble pas tout.
                </p>
                <p>
                  <strong>La confidentialité.</strong> Un prompt est un envoi de données. Les offres
                  grand public et les offres entreprise n&apos;ont pas les mêmes garanties, et la
                  région de traitement n&apos;est pas toujours celle qu&apos;on croit. Avant de coller
                  un contrat ou une liste de clients, il faut savoir où part la donnée et combien de
                  temps elle est gardée.
                </p>
                <p>
                  <strong>Le cadre réglementaire.</strong> L&apos;AI Act européen impose des obligations
                  d&apos;information et de transparence, plus lourdes sur certains usages (ressources
                  humaines, notation, santé). Le RGPD continue de s&apos;appliquer aux données
                  personnelles, quel que soit le fournisseur. Ce n&apos;est pas un sujet de juriste
                  lointain : c&apos;est ce qu&apos;on écrit dans la politique de confidentialité et ce
                  qu&apos;on accepte de mettre dans un prompt.
                </p>
                <p>
                  <strong>La dépendance et le coût.</strong> Les prix changent, les modèles
                  disparaissent, les quotas se resserrent. Un outil construit autour d&apos;une API
                  doit pouvoir changer de modèle sans être réécrit : c&apos;est une raison de plus
                  pour séparer la logique métier du fournisseur.
                </p>

                <Faq items={faqItems} />

                <p>
                  Pour aller plus loin, le{" "}
                  <Link href={routes.generateurBriefIdentite}>générateur de brief identité</Link>{" "}
                  montre à quoi ressemble un contexte bien posé, le{" "}
                  <Link href={serviceHref("identite-de-marque")}>travail d&apos;identité de marque</Link>{" "}
                  donne le cadre d&apos;une charte que l&apos;IA pourra ensuite décliner sans trahir,
                  et la page{" "}
                  <Link href={routes.agentsIa}>agents IA</Link> détaille ce qu&apos;on automatise
                  vraiment en PME, avec les garde-fous.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
