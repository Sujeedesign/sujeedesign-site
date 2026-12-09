/**
 * /guides/ia-pour-mon-entreprise : usages, coûts, conformité, feuille de route.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { IaSerie } from "@/components/pages/IaSerie";
import { routes } from "@/lib/routes";
import styles from "./IaPage.module.css";

export const pageMeta = {
  title: "Quelle IA pour mon entreprise ?",
  description:
    "Usages utiles par métier, coûts réels, RGPD et AI Act, charte d'usage et feuille de route 30/60/90 jours : la méthode pour équiper une TPE sans se tromper.",
};

export const aeo = {
  question: "Quelle IA choisir pour une petite entreprise ?",
  answer:
    "Pour une TPE, la question n'est pas le modèle mais la tâche. Trois critères décident : la fréquence (une tâche quotidienne mérite un abonnement, une tâche automatisée mérite une intégration), la sensibilité des données (un devis type n'est pas un dossier de paie), et le temps de relecture (sans relecture, la qualité chute). En pratique : un abonnement de 8 à 25 euros par mois pour commencer sur les devis, les e-mails et les fiches produits, puis une automatisation seulement sur la tâche qui revient chaque jour et suit toujours les mêmes étapes.",
};

export const faqItems = [
  {
    question: "Faut-il commencer par un abonnement ou par une intégration ?",
    answer:
      "Toujours par un abonnement. Un mois à 23 euros permet de vérifier que la tâche existe vraiment, qu'elle est fréquente et que la qualité obtenue est acceptable. L'intégration vient ensuite, sur une tâche unique et mesurée. Commencer par un développement, c'est payer cher pour découvrir que le besoin n'était pas là.",
  },
  {
    question: "Mes données clients peuvent-elles passer dans un prompt ?",
    answer:
      "Cela dépend du contrat, pas du modèle. Il faut trois réponses écrites : la donnée est-elle utilisée pour entraîner le modèle, combien de temps est-elle conservée, et dans quelle région est-elle traitée. Les offres entreprise et les API s'accompagnent en général d'un accord de sous-traitance et d'un engagement de non-entraînement ; les offres grand public sont plus floues. Pour des données de santé, de paie ou judiciaires, on reste sur un hébergement européen.",
  },
  {
    question: "Que m'impose l'AI Act ?",
    answer:
      "Le règlement européen est entré en application le 2 août 2026 pour la majorité de ses dispositions, y compris les obligations de transparence de l'article 50 : prévenir qu'un contenu est généré par une IA, et qu'une personne parle à une machine. Les obligations renforcées pour les systèmes à haut risque s'appliquent à partir de décembre 2027. Pour une TPE, l'essentiel tient en trois choses : dire quand un contenu est généré, ne pas utiliser d'IA pour noter ou filtrer des personnes sans cadre, et documenter les usages.",
  },
  {
    question: "Combien ça coûte vraiment, tout compris ?",
    answer:
      "Trois lignes : les licences (8 à 25 euros par personne et par mois), l'éventuelle intégration (de quelques centaines à quelques milliers d'euros selon la complexité), et le temps interne de relecture et de mise à jour des documents. C'est ce troisième poste qui domine et qu'on oublie. Une IA qui fait gagner deux heures par semaine et demande une heure de relecture fait gagner une heure : le calcul doit se faire là, pas sur le prix de l'abonnement.",
  },
  {
    question: "Faut-il former l'équipe ?",
    answer:
      "Oui, et trois heures suffisent au départ : à quoi ça sert, ce qu'on ne confie jamais, comment vérifier, et où sont les documents de référence. Sans ce cadre, chaque personne invente son usage, certaines collent des données sensibles, et personne ne mesure le gain. Une charte d'une page vaut mieux qu'une formation de trois jours.",
  },
  {
    question: "Et Mistral, pour une entreprise française ?",
    answer:
      "Mistral AI est le seul acteur de premier plan à proposer une offre européenne avec hébergement en Europe et des modèles ouverts, ce qui pèse dans un dossier de conformité ou un marché public. Ses modèles sont un cran en dessous des trois fronts américains sur les tâches les plus complexes, et largement suffisants pour la rédaction, le résumé, l'extraction et les assistants internes. Le réflexe utile : Mistral quand la donnée est sensible, un modèle américain quand la tâche exige le maximum.",
  },
];

const USAGES = [
  {
    profil: "Artisan, commerce local",
    tache: "Devis, réponses aux demandes, avis clients",
    gain: "1 à 2 h par semaine",
    risque: "Prix ou délai inventé si le tarif n'est pas fourni",
  },
  {
    profil: "TPE de services",
    tache: "Propositions commerciales, comptes rendus, relances",
    gain: "2 à 4 h par semaine",
    risque: "Ton trop générique, perte de la voix de l'entreprise",
  },
  {
    profil: "E-commerce",
    tache: "Fiches produits, réponses SAV, traduction",
    gain: "3 à 6 h par semaine",
    risque: "Caractéristiques techniques fausses, mentions légales à vérifier",
  },
  {
    profil: "Studio, agence",
    tache: "Briefs, veille, déclinaisons de contenus",
    gain: "2 à 5 h par semaine",
    risque: "Contenus interchangeables si la charte n'est pas fournie",
  },
  {
    profil: "Cabinet, conseil",
    tache: "Synthèses de documents, trames, recherche",
    gain: "2 à 4 h par semaine",
    risque: "Confidentialité : offre entreprise obligatoire",
  },
  {
    profil: "Restauration, événementiel",
    tache: "Menus, posts, réponses aux réservations",
    gain: "1 à 3 h par semaine",
    risque: "Allergènes et informations produit, jamais générés sans source",
  },
];

export function IAPourEntreprise() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Quelle IA
              <br />
              pour mon <span className={styles.accent}>entreprise</span>
            </h1>
            <p className="intro">
              La plupart des projets d&apos;IA en TPE échouent pour la même raison : on a choisi
              l&apos;outil avant d&apos;identifier la tâche. Voici la grille utilisée en mission,
              les usages qui rapportent vraiment selon le métier, les coûts complets, le cadre
              RGPD et AI Act, et une feuille de route de 90 jours.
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
              <a href="#methode">Trois questions</a>
              <a href="#usages">Usages par métier</a>
              <a href="#couts">Le coût complet</a>
              <a href="#conformite">RGPD et AI Act</a>
              <a href="#charte">La charte</a>
              <a href="#route">90 jours</a>
              <a href="#erreurs">Cinq erreurs</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="prose">
              <h2 id="methode">Trois questions avant d&apos;acheter quoi que ce soit</h2>
              <ol>
                <li>
                  <strong>Quelle tâche, combien de fois par semaine ?</strong> Si c&apos;est moins
                  d&apos;une fois par semaine, un abonnement suffit et il n&apos;y a rien à
                  automatiser. Si c&apos;est tous les jours, la même tâche, dans le même ordre, une
                  intégration devient rentable.
                </li>
                <li>
                  <strong>Quelles données passent dedans ?</strong> Un catalogue, un devis type, un
                  texte public : sans risque. Un dossier client nominatif, une fiche de paie, un
                  contrat : il faut un contrat de sous-traitance, un engagement de
                  non-entraînement et une région de traitement connue.
                </li>
                <li>
                  <strong>Qui relit, et combien de temps ?</strong> C&apos;est le poste de coût
                  caché. Une IA sans relecture produit une marque qui parle comme tout le monde ;
                    avec deux heures de relecture par semaine, le gain peut devenir nul.
                </li>
              </ol>
              <p>
                Une quatrième question, plus tardive mais décisive :{" "}
                <strong>que fait-on des documents existants ?</strong> L&apos;IA ne connaît ni vos
                tarifs, ni votre ton, ni vos références. Un assistant utile est un assistant nourri
                de vos documents. C&apos;est exactement ce que fait un RAG, décrit dans{" "}
                <Link href={routes.guideAgentIA}>la page sur les agents</Link>.
              </p>

              <h2 id="usages">Les usages qui rapportent, par métier</h2>
              <p>
                Ces estimations viennent de projets réels et de retours d&apos;usage : ce sont des
                ordres de grandeur, pas des promesses. Le gain est du temps de production, jamais
                une suppression de poste.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    Usages rentables et risque principal, par type d&apos;activité.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Profil</th>
                      <th scope="col">Tâche à confier</th>
                      <th scope="col">Gain observé</th>
                      <th scope="col">Risque à surveiller</th>
                    </tr>
                  </thead>
                  <tbody>
                    {USAGES.map((usage) => (
                      <tr key={usage.profil}>
                        <th scope="row">{usage.profil}</th>
                        <td data-label="Tâche">{usage.tache}</td>
                        <td data-label="Gain">{usage.gain}</td>
                        <td data-label="Risque">{usage.risque}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 id="couts">Le coût complet, avec un exemple chiffré</h2>
              <p>
                Prenons une entreprise de services qui produit vingt devis par mois, à quarante
                minutes chacun. L&apos;IA ne rédige pas le devis à votre place : elle prépare la
                trame, reformule le contexte client, propose trois formulations et vérifie la
                cohérence des postes. Résultat réaliste : vingt-cinq minutes au lieu de quarante,
                soit cinq heures économisées par mois.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    Trois scénarios de coût, pour la même tâche. Le temps humain pèse plus que la
                    licence.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Scénario</th>
                      <th scope="col">Coût mensuel</th>
                      <th scope="col">Ce qu&apos;il faut prévoir</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Un abonnement, usage manuel</th>
                      <td>8 à 25 €</td>
                      <td>Copier-coller, aucune intégration, relecture normale</td>
                    </tr>
                    <tr>
                      <th scope="row">Abonnement + modèles de prompts</th>
                      <td>8 à 25 € + 2 h de mise en place</td>
                      <td>Bibliothèque de prompts par type de devis, ton documenté</td>
                    </tr>
                    <tr>
                      <th scope="row">Intégration au CRM</th>
                      <td>Quelques centaines à quelques milliers d&apos;euros, puis des tokens</td>
                      <td>
                        Développement, tests sur cas réels, maintenance, journal des actions
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                La conclusion est presque toujours la même : commencez par l&apos;abonnement et une
                bibliothèque de prompts. L&apos;intégration ne se justifie que si la tâche est
                quotidienne et représente une charge identifiable.
              </p>

              <h2 id="conformite">RGPD et AI Act : ce qui s&apos;applique vraiment</h2>
              <p>
                Deux textes différents, souvent confondus. Le <strong>RGPD</strong> encadre les
                données personnelles, quel que soit l&apos;outil, et ne change pas parce qu&apos;on
                utilise une IA : il faut une base légale, une durée de conservation, et un contrat
                avec chaque prestataire qui traite des données pour votre compte.
              </p>
              <p>
                L&apos;<strong>AI Act</strong> encadre les systèmes d&apos;IA eux-mêmes. Depuis le
                2 août 2026, la majorité des dispositions s&apos;applique, dont les obligations de
                transparence de l&apos;article 50 : informer qu&apos;un contenu est généré par une
                IA, et qu&apos;une personne interagit avec une machine. Les obligations renforcées
                pour les systèmes dits à haut risque s&apos;appliquent à partir de décembre 2027.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>Les quatre questions à poser à un fournisseur, et la réponse attendue.</caption>
                  <thead>
                    <tr>
                      <th scope="col">Question</th>
                      <th scope="col">Réponse acceptable</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Vos modèles sont-ils entraînés sur nos données ?</th>
                      <td>Non, engagement contractuel écrit</td>
                    </tr>
                    <tr>
                      <th scope="row">Combien de temps conservez-vous nos contenus ?</th>
                      <td>Une durée chiffrée, et une option de suppression</td>
                    </tr>
                    <tr>
                      <th scope="row">Où sont traitées les données ?</th>
                      <td>Une région nommée, idéalement en Europe</td>
                    </tr>
                    <tr>
                      <th scope="row">Fournissez-vous un accord de sous-traitance ?</th>
                      <td>Oui, un DPA signable, pas une page marketing</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Pour une TPE, la conformité tient rarement à un service juridique : elle tient à une
                page de règles internes et à un choix de fournisseur documenté. C&apos;est peu, et
                c&apos;est ce qui manque dans neuf dossiers sur dix.
              </p>

              <h2 id="charte">La charte d&apos;usage en huit règles</h2>
              <ol>
                <li>Dire quand un contenu a été produit avec une IA, en interne comme en externe.</li>
                <li>Ne jamais coller de données de paie, de santé ou de dossier judiciaire.</li>
                <li>Fournir le document de référence plutôt que de faire confiance à la mémoire du modèle.</li>
                <li>Vérifier tout chiffre, toute date, toute citation, tout nom propre.</li>
                <li>Une personne relit et signe ce qui part chez un client.</li>
                <li>Aucune décision sur une personne (recrutement, refus, notation) sans revue humaine.</li>
                <li>Un compte nominatif par personne, pas un compte partagé.</li>
                <li>Mesurer le temps gagné une fois par trimestre, et arrêter ce qui ne rapporte pas.</li>
              </ol>

              <h2 id="route">La feuille de route 30 / 60 / 90 jours</h2>
              <div className="tableWrap">
                <table>
                  <caption>Un déroulé réaliste pour une équipe de une à dix personnes.</caption>
                  <thead>
                    <tr>
                      <th scope="col">Période</th>
                      <th scope="col">Objectif</th>
                      <th scope="col">Livrable concret</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Jours 1 à 30</th>
                      <td>Choisir une tâche et mesurer le point de départ</td>
                      <td>Un abonnement, trois prompts, un temps de référence noté</td>
                    </tr>
                    <tr>
                      <th scope="row">Jours 31 à 60</th>
                      <td>Industrialiser la tâche qui marche</td>
                      <td>Bibliothèque de prompts, documents de référence, charte d&apos;usage</td>
                    </tr>
                    <tr>
                      <th scope="row">Jours 61 à 90</th>
                      <td>Automatiser ou arrêter</td>
                      <td>Un agent encadré sur la tâche quotidienne, ou une décision d&apos;arrêt documentée</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Le point 30 jours est le plus important : sans temps de référence mesuré avant,
                aucune décision ne peut être prise après. C&apos;est aussi le moment où l&apos;on
                découvre que la tâche identifiée n&apos;était pas la bonne, ce qui est un résultat
                en soi.
              </p>

              <h2 id="erreurs">Les cinq erreurs qui coûtent cher</h2>
              <ul>
                <li>Acheter l&apos;outil avant d&apos;avoir écrit le processus qu&apos;il doit accélérer.</li>
                <li>Croire que la qualité viendra du modèle, alors qu&apos;elle vient du contexte fourni.</li>
                <li>Ne pas mesurer : impossible de savoir si le gain est réel.</li>
                <li>Laisser chacun bricoler son compte : aucune traçabilité, aucun cadre.</li>
                <li>Automatiser une tâche rare parce qu&apos;elle est pénible, alors que le volume ne le justifie pas.</li>
              </ul>

              <Faq items={faqItems} />

              <p>
                Pour choisir l&apos;outil lui-même, voir{" "}
                <Link href={routes.guideQuelleIA}>le comparatif par usage</Link>. Pour la prise en
                main, <Link href={routes.guideUtiliserIA}>utiliser ChatGPT, Claude, Gemini</Link>.
                Et si vous voulez un cadrage sur mesure, la prestation{" "}
                <Link href={routes.agentsIa}>agents IA et automatisation</Link> commence par un
                audit d&apos;une heure.
              </p>

              <IaSerie current={routes.guideIAPourEntreprise} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
