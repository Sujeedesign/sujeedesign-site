import { realisationPath, routes } from "@/lib/routes";

/**
 * Données du flux Pinterest `/pinterest.xml`.
 *
 * Un item = un visuel 1000x1500 déjà publié sur le site, avec sa page source.
 * Les images sont fabriquées par `scripts/build-pinterest-assets.mjs` (commitées),
 * donc le flux est prérendu au build et ne dépend d'aucune API ni d'aucun
 * traitement d'image en production.
 */

export const SITE_URL = "https://sujeedesign.com";
export const FEED_TITLE = "Sujeedesign — visuels publiables sur Pinterest";
export const FEED_DESCRIPTION =
  "Sélection de visuels de l'atelier Sujee Design au format 1000x1500 : clés d'art de la série GTA VI et réalisations du catalogue, chacun relié à sa page source.";

export type PinterestItem = {
  /** Identifiant stable, utilisé comme guid. */
  slug: string;
  title: string;
  description: string;
  /** Chemin de la page source sur le site. */
  path: string;
  /** Fichier dans public/assets/pinterest. */
  file: string;
  /** Date de publication, RFC 822 à la sortie. */
  pubDate: string;
};

const KEY_ART_PATH = routes.promptsKeyArtGta;

export const PINTEREST_ITEMS: PinterestItem[] = [
  // ---------------------------------------------------------------- réalisations
  {
    slug: "club-med-lettrage-ted",
    title: "Club Med TEd : un lettrage où chaque lettre devient une destination de voyage",
    description:
      "Un événement Club Med sur les expériences de voyage : les trois lettres de TEd deviennent une plage, une pente de ski, un désert. Lettrage photographique et système de diapositives. Le projet : https://sujeedesign.com/realisations/club-med",
    path: realisationPath("club-med"),
    file: "club-med.jpg",
    pubDate: "2026-11-30T10:00:00+01:00",
  },
  {
    slug: "club-med-ted-declinaisons",
    title: "Club Med TEd : le lettrage photographique décliné en plage, ski et désert",
    description:
      "Les trois lettres de TEd photographiées en décor : une plage, une pente de ski, un désert. La déclinaison la plus lisible du lettrage Club Med, présentée aussi en diapositives. https://sujeedesign.com/realisations/club-med",
    path: realisationPath("club-med"),
    file: "club-med-lettrage.jpg",
    pubDate: "2026-11-29T10:00:00+01:00",
  },
  {
    slug: "saft-energy-storage-jeu-stand",
    title: "Saft : un jeu web de stockage d'énergie pour tenir un stand toute la journée",
    description:
      "Rendre ludique un sujet industriel : un jeu web de salon, jouable debout, pour tenir un stand toute la journée et parler stockage d'énergie. Concept, écran d'accueil et parcours de partie. https://sujeedesign.com/realisations/saft-energy-storage",
    path: realisationPath("saft-energy-storage"),
    file: "saft-energy-storage.jpg",
    pubDate: "2026-11-28T10:00:00+01:00",
  },
  {
    slug: "lg-sales-talk-application-vendeur",
    title: "LG Sales Talk : l'app vendeur qui sort l'argument produit sans quitter le client",
    description:
      "Une application pour les vendeurs LG en magasin : retrouver une référence et sortir l'argument technique juste, sans quitter le client des yeux. Parcours vendeur, fiche produit, maquette. https://sujeedesign.com/realisations/lg-sales-talk",
    path: realisationPath("lg-sales-talk"),
    file: "lg-sales-talk.jpg",
    pubDate: "2026-11-27T10:00:00+01:00",
  },
  {
    slug: "dekra-laval-diapos-strategiques",
    title: "DEKRA pour Laval : des diapos lisibles à six mètres devant un comité",
    description:
      "Une présentation de rendez-vous stratégique pour la Ville de Laval : attirer des jeunes familles, rester lisible à six mètres et tenir debout devant un comité. Système de diapositives et hiérarchie typographique. https://sujeedesign.com/realisations/dekra",
    path: realisationPath("dekra"),
    file: "dekra.jpg",
    pubDate: "2026-11-26T10:00:00+01:00",
  },
  {
    slug: "analog-way-site-trois-clics",
    title: "Analog Way : un site produit où l'intégrateur trouve le bon boîtier en trois clics",
    description:
      "Un fabricant de matériel broadcast qui vend des machines complexes à des intégrateurs : un site où trouver le bon boîtier en trois clics. Arborescence, gabarits produits et système typographique. https://sujeedesign.com/realisations/analog-way",
    path: realisationPath("analog-way"),
    file: "analog-way.jpg",
    pubDate: "2026-11-25T10:00:00+01:00",
  },
  {
    slug: "analog-way-gabarit-produit",
    title: "Analog Way : le gabarit produit du site broadcast, même cadrage pour chaque boîtier",
    description:
      "Gabarit produit du site Analog Way : la série de boîtiers broadcast cadrée de la même façon, la hiérarchie typographique et les repères techniques qui aident à choisir. https://sujeedesign.com/realisations/analog-way",
    path: realisationPath("analog-way"),
    file: "analog-way-produit.jpg",
    pubDate: "2026-11-24T10:00:00+01:00",
  },
  {
    slug: "analog-way-interface-produit",
    title: "Analog Way : l'interface produit pensée pour trois clics, comparatif compris",
    description:
      "L'interface produit d'Analog Way pensée pour trois clics : navigation, comparatif des boîtiers et fiches techniques lisibles par un intégrateur pressé. https://sujeedesign.com/realisations/analog-way",
    path: realisationPath("analog-way"),
    file: "analog-way-interface.jpg",
    pubDate: "2026-11-23T10:00:00+01:00",
  },
  {
    slug: "evenement-spectacle-deux-univers",
    title: "L'Événement Spectacle : arbre de Noël d'entreprise et soirée cabaret sur un même site",
    description:
      "Deux univers très différents sur un même site : l'arbre de Noël d'entreprise et la soirée cabaret, sans que l'un mange l'autre. Architecture de l'information, page d'accueil et modules de réservation. https://sujeedesign.com/realisations/evenement-spectacle",
    path: realisationPath("evenement-spectacle"),
    file: "evenement-spectacle.jpg",
    pubDate: "2026-11-22T10:00:00+01:00",
  },
  {
    slug: "elerya-maroquinerie-premier-visuel",
    title: "Elerya : une marque de maroquinerie qui paraît installée dès le premier visuel",
    description:
      "Une marque de maroquinerie qui doit paraître installée dès le premier visuel, sans budget de campagne : tout tient au cadrage et à la matière. Logotype, typographie et direction photo produit. https://sujeedesign.com/realisations/elerya",
    path: realisationPath("elerya"),
    file: "elerya.jpg",
    pubDate: "2026-11-21T10:00:00+01:00",
  },
  {
    slug: "le-kolam-identite-indienne",
    title: "Le Kolam : une identité indienne du plan de salle à la vitrine du restaurant",
    description:
      "Une identité indienne complète pour Le Kolam, du plan de salle à la vitrine : un motif kolam décliné sur la carte, le design mural et le site. Direction artistique à Val d'Europe. https://sujeedesign.com/realisations/le-kolam",
    path: realisationPath("le-kolam"),
    file: "le-kolam.jpg",
    pubDate: "2026-11-20T10:00:00+01:00",
  },
  {
    slug: "societe-generale-voeux-2018-films",
    title: "Société Générale : deux films de vœux 2018 animés d'après les œuvres de sa collection",
    description:
      "Deux films de vœux 2018 pour la Société Générale, écrits à partir d'œuvres de sa collection : scénario, storyboard, direction artistique et animation After Effects. https://sujeedesign.com/realisations/societe-generale-voeux-2018",
    path: realisationPath("societe-generale-voeux-2018"),
    file: "societe-generale-voeux-2018.jpg",
    pubDate: "2026-11-19T10:00:00+01:00",
  },
  {
    slug: "logofolio-logotypes-2013-2017",
    title: "Logofolio Sujee Design : une sélection de logotypes créés entre 2013 et 2017",
    description:
      "Des logotypes créés entre 2013 et 2017, chacun sur sa planche : le signe, et le contexte de la marque quand il existe. Une sélection de marques passées par l'atelier. https://sujeedesign.com/realisations/logofolio",
    path: realisationPath("logofolio"),
    file: "logofolio.jpg",
    pubDate: "2026-11-18T10:00:00+01:00",
  },
  // ------------------------------------------------------------------ key art GTA
  {
    slug: "keyart-gta-rajinikanth",
    title: "Key art GTA VI : Rajinikanth, fusil à la main, dans une rue tropicale au crépuscule",
    description:
      "Rajinikanth en braqueur façon GTA VI, fusil à la main dans une rue tropicale au crépuscule. Un key art généré pour la série, avec son prompt complet à adapter à votre projet. https://sujeedesign.com/ressources/prompts-key-art-gta",
    path: KEY_ART_PATH,
    file: "keyart-rajinikanth.jpg",
    pubDate: "2026-11-17T10:00:00+01:00",
  },
  {
    slug: "keyart-gta-trisha-sari-kalachnikov",
    title: "Key art GTA VI : Trisha en sari rouge et Kalachnikov devant une station-service",
    description:
      "Trisha en sari rouge à liseré doré, Kalachnikov en travers du corps, devant une station-service au crépuscule : le contraste tenue traditionnelle et arme qui fait le key art GTA VI. https://sujeedesign.com/ressources/prompts-key-art-gta",
    path: KEY_ART_PATH,
    file: "keyart-trisha.jpg",
    pubDate: "2026-11-16T10:00:00+01:00",
  },
  {
    slug: "keyart-gta-samantha-plage-moto",
    title: "Key art GTA VI : Samantha en bikini violet, une rose et une moto sur la plage",
    description:
      "Samantha en bikini violet, une rose à la main, appuyée sur une moto rétro face à une skyline de bord de mer. Un key art open-world au crépuscule, généré par prompt. https://sujeedesign.com/ressources/prompts-key-art-gta",
    path: KEY_ART_PATH,
    file: "keyart-samantha.jpg",
    pubDate: "2026-11-15T10:00:00+01:00",
  },
  {
    slug: "keyart-gta-trishavijay-route-cotiere",
    title: "Key art GTA VI : Trisha et Vijay, sari et chemise noire, sur la route côtière",
    description:
      "Trisha et Vijay marchant vers l'objectif sur une route côtière mouillée, sari magenta et chemise noire, Ambassador portière ouverte : un duo façon affiche de braquage. https://sujeedesign.com/ressources/prompts-key-art-gta",
    path: KEY_ART_PATH,
    file: "keyart-trishavijay.jpg",
    pubDate: "2026-11-14T10:00:00+01:00",
  },
  {
    slug: "keyart-gta-ajith-pilote",
    title: "Key art GTA VI : Ajith Kumar en combinaison de pilote sur la pit lane",
    description:
      "Ajith Kumar en combinaison de course rouge et blanc, casque au poing, sur la pit lane d'un circuit au crépuscule. Un key art pilote pour la série GTA VI, prompt inclus. https://sujeedesign.com/ressources/prompts-key-art-gta",
    path: KEY_ART_PATH,
    file: "keyart-ajith.jpg",
    pubDate: "2026-11-13T10:00:00+01:00",
  },
  {
    slug: "keyart-gta-anupama-duo-masque",
    title: "Key art GTA VI : Anupama Druv, duo masqué et pistolet sur une avenue de Chennai",
    description:
      "Anupama Druv et son comparse, bandanas sur le visage, arpentent une avenue de Chennai au crépuscule, gare et phare en fond. Un duo masqué façon key art GTA VI. https://sujeedesign.com/ressources/prompts-key-art-gta",
    path: KEY_ART_PATH,
    file: "keyart-anupama.jpg",
    pubDate: "2026-11-12T10:00:00+01:00",
  },
  {
    slug: "keyart-gta-nayanthara-rooftop",
    title: "Key art GTA VI : Nayanthara en robe de soirée et pistolet sur un rooftop fleuri",
    description:
      "Nayanthara en robe de soirée noire, pistolet au poing, sur un rooftop fleuri avec un gopuram au loin. Élégance et arme : la recette du key art GTA VI. https://sujeedesign.com/ressources/prompts-key-art-gta",
    path: KEY_ART_PATH,
    file: "keyart-nayanthara.jpg",
    pubDate: "2026-11-11T10:00:00+01:00",
  },
];
