/**
 * /guides/quelle-ia-choisir : pilier du cluster IA.
 * Rôle : la décision (quel outil pour quel usage). La pédagogie est répartie
 * dans les cinq pages de la série, liées en fin de page par <IaSerie />.
 */
import Link from "next/link";
import Faq from "@/components/Faq";
import { IaSerie } from "@/components/pages/IaSerie";
import { routes } from "@/lib/routes";
import styles from "./IaPage.module.css";

export const pageMeta = {
  // 43 caractères + « — Sujee Design » (15) = 58, sous la borne de troncature.
  // Reformulé le 17 déc. 2026 : 64 impressions sur 9 jours et 0 clic, requêtes
  // réelles génériques (« quelle ia choisir », « quel ia choisir », « quelle ia »)
  // plus « meilleur abonnement ia ». On garde la requête en tête et on remplace
  // la liste de marques par l'angle « comparatif par usage », qui est le contenu réel.
  title: "Quelle IA choisir ? Le comparatif par usage",
  description:
    "Quelle IA pour quelle tâche : rédaction, Gmail, recherche sourcée, données sensibles. 6 outils comparés, prix de décembre 2026, 4 profils, un test d'une heure.",
};

export const aeo = {
  question: "Quelle IA choisir, et pour quoi faire ?",
  answer:
    "Il n'y a pas de meilleure IA dans l'absolu. Pour rédiger et structurer en français, Claude et GPT arrivent en tête. Pour travailler dans Gmail et Docs ou avaler un rapport de 200 pages, Gemini est le plus intégré. Pour une réponse sourcée et vérifiable, Perplexity cite chaque page utilisée. Pour le temps réel, Grok s'appuie sur X. Pour des données sensibles, Mistral est la seule option européenne sérieuse. Le vrai critère n'est pas le classement, c'est le couple tâche / coût / données que vous acceptez de confier.",
};

export const faqItems = [
  {
    question: "Quel est le meilleur modèle aujourd'hui ?",
    answer:
      "Aucun ne l'est durablement. Les trois fronts se tiennent dans quelques points de benchmark et l'ordre change à chaque sortie, soit tous les deux à trois mois. Ce qui ne change pas : Claude est réputé sur la rédaction longue et le code, GPT sur la polyvalence et les outils, Gemini sur le contexte très long et l'écosystème Google, Grok sur le temps réel. Un test sur vos propres documents vaut mieux que n'importe quel classement.",
  },
  {
    question: "Perplexity, c'est une IA comme les autres ?",
    answer:
      "Non, c'est une couche de recherche, pas un modèle maison. Perplexity route vos questions vers GPT-6.2, Claude, Gemini ou Grok, consulte le web et rend une réponse dont chaque affirmation renvoie à ses sources. C'est ce qui le distingue : on vérifie en un clic. Il est donc mauvais juge pour rédiger une page de marque, et très bon pour une veille, un comparatif ou un rapport qu'un client va challenger.",
  },
  {
    question: "Abonnement ou API ?",
    answer:
      "Un abonnement (8 à 25 euros par mois) suffit pour une personne qui travaille dans une interface. L'API se justifie dès qu'un traitement doit être automatisé, répété ou branché sur un site, et se facture au token. L'ordre logique pour une TPE : un mois d'abonnement pour vérifier la tâche, puis l'API uniquement sur une tâche identifiée et mesurée.",
  },
  {
    question: "Le moins cher suffit-il ?",
    answer:
      "Souvent, oui. Sur une reformulation, un résumé ou un classement, un modèle rapide et bon marché donne 90 % du résultat pour un dixième du prix. Le modèle haut de gamme se justifie sur les tâches à plusieurs étapes : analyse de données, code, planification, rédaction longue à contraintes fortes. Payer le haut de gamme pour du courrier type est le gaspillage le plus courant.",
  },
  {
    question: "Et Mistral, pour une entreprise française ?",
    answer:
      "C'est le seul acteur de premier plan avec hébergement européen et modèles ouverts, ce qui pèse dans un dossier RGPD ou un marché public. Ses modèles sont un cran en dessous des trois fronts américains sur les tâches les plus complexes, et suffisants pour la rédaction, le résumé, l'extraction et les assistants internes. Le réflexe : Mistral quand la donnée est sensible, un modèle américain quand la tâche exige le maximum.",
  },
  {
    question: "Combien de temps pour savoir si l'outil convient ?",
    answer:
      "Une heure de test sérieux : trois de vos vrais documents, la même demande aux trois outils en version gratuite, et vous gardez celui dont vous acceptez la sortie sans réécrire. Un mois d'usage réel confirme ou infirme. C'est plus fiable que trois semaines de lectures comparatives.",
  },
];

export function QuelleIA() {
  return (
    <div>
      <header className="page">
        <div className="wrap">
          <div className="page-head">
            <h1 className={styles.titre}>
              Quelle IA choisir,
              <br />
              et <span className={styles.accent}>pour quoi faire</span>
            </h1>
            <p className="intro">
              Il n&apos;y a pas de meilleure IA, il y a de meilleurs couples tâche / outil. Cette
              page donne la décision : quel assistant pour quel usage, à quel prix, avec quelles
              données. Les cinq pages de la série expliquent ensuite la mécanique, les agents, les
              usages en entreprise, la prise en main et le vocabulaire. Prix relevés les 9 et 11
              décembre 2026 sur les pages tarifaires officielles.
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
              <a href="#trois-questions">Trois questions</a>
              <a href="#comparatif">Le comparatif</a>
              <a href="#perplexity">Perplexity</a>
              <a href="#prix">Ce que ça coûte</a>
              <a href="#pieges">Trois pièges</a>
              <a href="#test">Le test d&apos;une heure</a>
              <a href="#profils">Quatre profils</a>
              <a href="#faq">FAQ</a>
            </nav>
            <div className="prose">
              <h2 id="trois-questions">Trois questions avant de comparer</h2>
              <ol>
                <li>
                  <strong>Quelle tâche, à quelle fréquence ?</strong> Une tâche quotidienne et
                  répétitive mérite un outil dédié ou une automatisation. Une tâche hebdomadaire se
                  traite à l&apos;abonnement, sans intégration.
                </li>
                <li>
                  <strong>Dans quel écosystème travaillez-vous ?</strong> Si votre journée est dans
                  Gmail, Docs et Sheets, Gemini évite les allers-retours. Si vous produisez des
                  textes longs, Claude. Si vous voulez des extensions partout, GPT.
                </li>
                <li>
                  <strong>Quelles données passent dedans ?</strong> Un catalogue ou un devis type
                  n&apos;est pas un dossier client nominatif. Ce critère peut éliminer deux options
                  sur trois avant même de parler qualité.
                </li>
              </ol>

              <h2 id="comparatif">Le comparatif, par usage</h2>
              <div className="tableWrap">
                <table>
                  <caption>
                    Usage courant et modèle à essayer en premier, au 9 décembre 2026.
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
                      <td>Contexte d&apos;un million de tokens et intégration Google</td>
                    </tr>
                    <tr>
                      <th scope="row">Recherche d&apos;actualité, veille</th>
                      <td data-label="Modèle">GPT, Gemini, Grok</td>
                      <td>Recherche web native ; Grok reste le plus rapide sur X</td>
                    </tr>
                    <tr>
                      <th scope="row">Recherche sourcée, veille, rapport à justifier</th>
                      <td data-label="Modèle">Perplexity</td>
                      <td>Chaque phrase renvoie à sa source : la vérification prend un clic</td>
                    </tr>
                    <tr>
                      <th scope="row">Travail dans Gmail, Docs, Sheets</th>
                      <td data-label="Modèle">Gemini</td>
                      <td>Le seul à vivre dans les outils Google au quotidien</td>
                    </tr>
                    <tr>
                      <th scope="row">Administratif et analyse de fichiers</th>
                      <td data-label="Modèle">GPT</td>
                      <td>Extensions (Excel, Word, Drive) et mémoire de projet</td>
                    </tr>
                    <tr>
                      <th scope="row">Données sensibles, marché européen</th>
                      <td data-label="Modèle">Mistral, sinon offre entreprise</td>
                      <td>Hébergement européen et modèles ouverts</td>
                    </tr>
                    <tr>
                      <th scope="row">Génération d&apos;image et de vidéo</th>
                      <td data-label="Modèle">Gemini, GPT</td>
                      <td>Génération et retouche intégrées aux deux écosystèmes</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 id="perplexity">Perplexity : un moteur, pas un modèle</h2>
              <p>
                Perplexity est le cinquième nom qui revient dès qu&apos;on compare les assistants, et
                c&apos;est le seul qui ne soit pas un modèle. C&apos;est une couche de recherche : il
                envoie votre question à un modèle externe (GPT-6.2 Sol, Claude Sonnet 5.5, Gemini 4
                Neon, Grok 4.7 selon le mode choisi), consulte le web, puis rédige une réponse dont
                chaque affirmation porte un lien vers la page utilisée.
              </p>
              <p>
                Conséquence pratique : <strong>on peut vérifier</strong>. Sur une veille
                concurrentielle, un comparatif de prix ou un mémoire, c&apos;est la différence entre
                une réponse qu&apos;il faut recouper à la main et une réponse qu&apos;on contrôle en
                trois clics. C&apos;est aussi sa limite : Perplexity répond vite et bien à « que dit
                le web », pas à « écris dans ma voix ». Pour une page de marque, un texte long ou un
                ton maison, Claude ou GPT restent devant.
              </p>
              <p>
                Trois usages où il gagne sa place dans une TPE : la veille sectorielle (ses rapports
                citent leurs sources), le renseignement avant un rendez-vous client, et la
                vérification d&apos;un chiffre ou d&apos;une date avant publication. Le navigateur
                Comet, inclus dans l&apos;abonnement, ajoute l&apos;assistant à la navigation
                elle-même, avec la mémoire des projets ouverts.
              </p>
              <p>
                À l&apos;inverse, ne lui demandez pas de trancher une question sans source publique, ni
                de produire un document de vingt pages cohérent : il répond à ce qui existe en ligne,
                avec les défauts de ce qui existe en ligne.
              </p>

              <h2 id="prix">Ce que ça coûte</h2>
              <p>
                Deux façons de payer, deux usages. L&apos;abonnement donne un accès dans une
                interface, pour une personne. L&apos;API facture chaque token consommé, pour un
                programme. Une TPE commence par l&apos;abonnement.
              </p>
              <div className="tableWrap">
                <table>
                  <caption>
                    Abonnements grand public, prix d&apos;appel relevés les 9 et 11 décembre 2026, hors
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
                      <th scope="row">Perplexity</th>
                      <td data-label="Gratuit">Oui, avec recherches illimitées en mode Best</td>
                      <td data-label="Payant">Pro à 20 $ par mois, 22 € TTC en France ; 10 $ en tarif étudiant</td>
                      <td>Max à 200 $, Enterprise sur devis</td>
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
              <div className="tableWrap">
                <table>
                  <caption>
                    Prix API par million de tokens, modèles phares, relevés le 9 décembre 2026 sur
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
                Ordre de grandeur : une page A4 fait environ 1 000 tokens. Une demande qui consomme
                2 000 tokens d&apos;entrée et produit 1 500 tokens de sortie coûte environ 0,02 $ sur
                un modèle à 2 $ / 10 $. Le coût réel d&apos;un projet n&apos;est donc pas le token :
                c&apos;est le temps humain de relecture et la maintenance des documents de référence.
              </p>

              <h2 id="pieges">Trois pièges qui coûtent plus cher que le modèle</h2>
              <p>
                <strong>Le classement comme argument d&apos;achat.</strong> Un benchmark mesure des
                tâches standardisées, pas la vôtre. Deux outils peuvent être excellents et l&apos;un
                des deux seulement adapté à votre ton, votre jargon, vos documents.
              </p>
              <p>
                <strong>La relecture oubliée.</strong> Une IA qui produit un brouillon en trois
                secondes et demande vingt minutes de correction ne fait pas gagner de temps.
                C&apos;est le premier chiffre à mesurer, avant même de comparer les modèles.
              </p>
              <p>
                <strong>La dépendance au fournisseur.</strong> Les prix changent, les modèles
                disparaissent, les quotas se resserrent. Toute intégration doit pouvoir changer de
                modèle sans réécriture : c&apos;est un choix d&apos;architecture, pas de fidélité.
              </p>

              <h2 id="test">Le test d&apos;une heure, à faire avant d&apos;acheter</h2>
              <p>
                Un comparatif lu pendant trois semaines ne remplace pas une heure d&apos;essai sur vos
                propres documents. Le protocole tient en quatre étapes, et il se refait à chaque
                changement de modèle.
              </p>
              <ol>
                <li>
                  <strong>Prenez trois documents réels.</strong> Un texte court à réécrire, un
                  document long à résumer, un cas où l&apos;information manque volontairement. Ce
                  troisième cas est le plus révélateur : il montre si l&apos;outil invente ou
                  signale le manque.
                </li>
                <li>
                  <strong>Écrivez un seul prompt, identique partout.</strong> Même rôle, même
                  contexte, mêmes contraintes, même format. Sans cette égalité, la comparaison ne
                  mesure que la qualité de vos prompts.
                </li>
                <li>
                  <strong>Notez cinq critères, pas une impression.</strong> Justesse factuelle,
                  respect du format, respect du ton, temps de relecture, et refus d&apos;inventer.
                  Une note de 1 à 3 suffit.
                </li>
                <li>
                  <strong>Recommencez le lendemain.</strong> Un modèle qui donne un bon résultat une
                  fois peut décevoir sur la même demande le jour suivant. La régularité compte plus
                  que le meilleur essai.
                </li>
              </ol>
              <div className="tableWrap">
                <table>
                  <caption>
                    La grille à remplir pour chaque outil testé. Le total sur 15 départage rarement
                    à lui seul : regardez surtout la ligne qui compte pour vous.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Critère</th>
                      <th scope="col">Ce qu&apos;on observe</th>
                      <th scope="col">Pourquoi ça décide</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Justesse factuelle</th>
                      <td>Chiffres, noms et dates conformes au document fourni</td>
                      <td>Un seul faux chiffre suffit à faire relire tout le texte</td>
                    </tr>
                    <tr>
                      <th scope="row">Respect du format</th>
                      <td>Longueur, structure et consignes tenues du premier coup</td>
                      <td>Chaque aller-retour de correction coûte plus que le token</td>
                    </tr>
                    <tr>
                      <th scope="row">Respect du ton</th>
                      <td>La voix de l&apos;entreprise, pas un style générique</td>
                      <td>C&apos;est ce qui distingue un contenu publiable d&apos;un brouillon</td>
                    </tr>
                    <tr>
                      <th scope="row">Temps de relecture</th>
                      <td>Minutes passées à corriger avant publication</td>
                      <td>Le seul chiffre qui dit si le gain est réel</td>
                    </tr>
                    <tr>
                      <th scope="row">Refus d&apos;inventer</th>
                      <td>Signale l&apos;information manquante au lieu de la fabriquer</td>
                      <td>La différence entre un assistant utile et une source d&apos;erreurs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                À l&apos;issue de ce test, la décision est presque toujours plus simple qu&apos;au
                départ : un outil gagne sur deux critères, l&apos;autre sur le reste. Le bon choix
                consiste souvent à garder le moins cher qui passe la barre sur la tâche principale,
                plutôt qu&apos;à chercher celui qui excelle partout.
              </p>

              <h2 id="profils">La décision en quatre profils</h2>
              <div className="tableWrap">
                <table>
                  <caption>Point de départ par situation, à ajuster après un mois d&apos;usage réel.</caption>
                  <thead>
                    <tr>
                      <th scope="col">Situation</th>
                      <th scope="col">Départ</th>
                      <th scope="col">Ensuite</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Indépendant, usage quotidien polyvalent</th>
                      <td>ChatGPT Plus ou Claude Pro</td>
                      <td>Un projet par client, avec les documents dedans</td>
                    </tr>
                    <tr>
                      <th scope="row">Équipe déjà sur Google Workspace</th>
                      <td>Gemini, inclus dans l&apos;abonnement Workspace selon l&apos;offre</td>
                      <td>Un assistant interne branché sur Drive</td>
                    </tr>
                    <tr>
                      <th scope="row">Production de contenus longs</th>
                      <td>Claude Pro</td>
                      <td>Une charte de ton fournie en prompt système, un fil par projet</td>
                    </tr>
                    <tr>
                      <th scope="row">Veille, recherche, rapports à sourcer</th>
                      <td>Perplexity Pro, en complément de l&apos;assistant principal</td>
                      <td>Des collections par sujet, et les sources exportées avec le rapport</td>
                    </tr>
                    <tr>
                      <th scope="row">Données sensibles, secteur réglementé</th>
                      <td>Mistral ou offre entreprise avec hébergement UE</td>
                      <td>Déploiement encadré, journalisation des accès</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Faq items={faqItems} />

              <p>
                Pour comprendre ce qui se passe sous le capot avant de choisir, commencez par{" "}
                <Link href={routes.guideCommentFonctionneIA}>comment fonctionne une IA</Link>. Pour
                la différence entre répondre et agir,{" "}
                <Link href={routes.guideAgentIA}>une IA, un agent</Link>. Pour un cadre en
                entreprise,{" "}
                <Link href={routes.guideIAPourEntreprise}>quelle IA pour mon entreprise</Link>, et
                pour la mise en pratique,{" "}
                <Link href={routes.guideUtiliserIA}>utiliser ChatGPT, Claude et Gemini</Link>.
              </p>

              <IaSerie current={routes.guideQuelleIA} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
