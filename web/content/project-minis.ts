import type { Project } from "./projects";

/**
 * Mini description d'une carte projet, une phrase courte (une à deux lignes
 * selon la largeur). Elle remplace la liste des disciplines qui répétait les
 * métadonnées en haut et les mots clés en bas de chaque carte.
 *
 * Clé = slug du projet. Un slug absent retombe sur la première phrase du pitch.
 */
const MINIS: Record<string, string> = {
  prevenzione: "Un jeune homme descend, se parfume et traverse le quartier jusqu’à l’aube.",
  "xviii-xix": "Une femme en rouge traverse le 19e : la charge n’aura pas lieu.",
  harmozo: "Quatre femmes de Paris Nord portent JUSTE, le premier parfum d’Harmozo.",
  "fleur-de-louse": "Un parfum qui s’appelle Loser, et un garçon seul dans le métro.",
  elerya: "Une marque de maroquinerie qui devait paraître installée dès le premier visuel.",
  "evenement-spectacle": "Deux univers sur un site : l’arbre de Noël d’entreprise et la soirée cabaret.",
  "club-med": "Trois lettres, trois destinations : une plage, une pente de ski, un désert.",
  dekra: "Une présentation stratégique lisible à six mètres, pour attirer les jeunes familles à Laval.",
  "saft-energy-storage": "Un jeu web de salon pour rendre ludique le stockage d’énergie.",
  "lg-sales-talk": "Une application pour les vendeurs en magasin, sans quitter le client des yeux.",
  "societe-generale-voeux-2018":
    "Deux films de vœux 2018 écrits à partir des œuvres de la collection Société Générale.",
  "american-steak-house": "Un steakhouse à Saint-Brice, identité western sur carte noire, façade et réseaux.",
  "le-kolam": "Une identité indienne complète, du motif kolam à la carte, la vitrine et les murs.",
  "analog-way": "Un site pour trouver le bon boîtier broadcast en trois clics.",
  logofolio: "Des logotypes réalisés entre 2013 et 2017, chacun avec son signe et son contexte.",
};

export function miniFor(project: Pick<Project, "slug" | "pitch">): string {
  const known = MINIS[project.slug];
  if (known) return known;
  const first = project.pitch.split(/(?<=[.!?])\s+/)[0]?.trim();
  return first || project.pitch;
}
