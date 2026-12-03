#!/usr/bin/env node
/**
 * Génère les visuels 1000x1500 du flux Pinterest (/pinterest.xml).
 *
 * À lancer une fois en local après ajout/modification d'un visuel, puis à
 * committer : le flux est prérendu et ne dépend d'aucun traitement d'image au
 * build ni en production.
 *
 *   node scripts/build-pinterest-assets.mjs
 *
 * Deux traitements, jamais d'upscale :
 * - "fit" : l'image source est posée à sa taille native (réduite si besoin) sur
 *   un fond flou construit à partir d'elle-même. Aucun recadrage, donc aucun
 *   risque de couper un sujet ou un logotype.
 * - "crop" : recadrage centré 2:3, réservé aux sources dont la hauteur permet
 *   de remplir 1000x1500 sans agrandir.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W = 1000;
const H = 1500;

/** @type {{out: string, src: string, mode: "fit" | "crop"}[]} */
const ASSETS = [
  // Réalisations : couvertures verticales du catalogue
  { out: "club-med.jpg", src: "assets/img/projet/club-med/cover-portrait.jpg", mode: "fit" },
  { out: "saft-energy-storage.jpg", src: "assets/img/projet/saft-energy-storage/cover-portrait.jpg", mode: "fit" },
  { out: "lg-sales-talk.jpg", src: "assets/img/projet/lg-sales-talk/cover-portrait.jpg", mode: "fit" },
  { out: "dekra.jpg", src: "assets/img/projet/dekra/cover-portrait.jpg", mode: "fit" },
  { out: "analog-way.jpg", src: "assets/img/projet/analog-way/cover-portrait.jpg", mode: "fit" },
  { out: "evenement-spectacle.jpg", src: "assets/img/projet/evenement-spectacle/cover-portrait.jpg", mode: "fit" },
  { out: "elerya.jpg", src: "assets/img/projet/elerya/cover-portrait.jpg", mode: "fit" },
  { out: "le-kolam.jpg", src: "assets/img/projet/le-kolam/cover-portrait.jpg", mode: "fit" },
  { out: "societe-generale-voeux-2018.jpg", src: "assets/img/projet/societe-generale-voeux-2018/cover-portrait.jpg", mode: "fit" },
  { out: "logofolio.jpg", src: "assets/img/projet/logofolio/cover-portrait.jpg", mode: "fit" },
  // Réalisations : visuels de galerie assez grands pour un recadrage 2:3
  { out: "club-med-lettrage.jpg", src: "assets/img/projet/club-med/01.jpg", mode: "crop" },
  { out: "analog-way-produit.jpg", src: "assets/img/projet/analog-way/05.jpg", mode: "crop" },
  { out: "analog-way-interface.jpg", src: "assets/img/projet/analog-way/06.jpg", mode: "crop" },
  // Key art GTA VI : la série est en 4:5, donc fond flou plutôt que recadrage
  { out: "keyart-rajinikanth.jpg", src: "assets/keyart/serie-rajini.jpg", mode: "fit" },
  { out: "keyart-trisha.jpg", src: "assets/keyart/serie-trisha.jpg", mode: "fit" },
  { out: "keyart-samantha.jpg", src: "assets/keyart/serie-samantha.jpg", mode: "fit" },
  { out: "keyart-nayanthara.jpg", src: "assets/keyart/serie-nayanthara.jpg", mode: "fit" },
  { out: "keyart-anupama.jpg", src: "assets/keyart/serie-anupama.jpg", mode: "fit" },
  { out: "keyart-ajith.jpg", src: "assets/keyart/serie-ajith.jpg", mode: "fit" },
  { out: "keyart-trishavijay.jpg", src: "assets/keyart/serie-trishavijay.jpg", mode: "fit" },
];

const outDir = path.join(root, "public/assets/pinterest");

const build = async ({ out, src, mode }) => {
  const input = path.join(root, "public", src);
  const meta = await sharp(input).metadata();
  const target = path.join(outDir, out);

  if (mode === "crop") {
    // cover : on réduit puis on recadre au centre, sans jamais agrandir.
    if (meta.width < W || meta.height < H) {
      throw new Error(`${src} trop petite pour un recadrage ${W}x${H} (${meta.width}x${meta.height})`);
    }
    await sharp(input).rotate().resize(W, H, { fit: "cover", position: "centre" }).jpeg({ quality: 86, mozjpeg: true }).toFile(target);
  } else {
    const scale = Math.min(1, H / (meta.height || H), W / (meta.width || W));
    const fgW = Math.round((meta.width || W) * scale);
    const fgH = Math.round((meta.height || H) * scale);
    const fg = await sharp(input).rotate().resize(fgW, fgH, { fit: "inside" }).toBuffer();
    const backdrop = await sharp(input)
      .rotate()
      .resize(W, H, { fit: "cover", position: "centre" })
      .blur(55)
      .modulate({ brightness: 0.72, saturation: 0.9 })
      .toBuffer();
    await sharp(backdrop)
      .composite([{ input: fg, left: Math.round((W - fgW) / 2), top: Math.round((H - fgH) / 2) }])
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(target);
  }

  const check = await sharp(target).metadata();
  if (check.width !== W || check.height !== H) {
    throw new Error(`${out} : ${check.width}x${check.height}, attendu ${W}x${H}`);
  }
  console.log(`ok ${out} <- ${src} (${meta.width}x${meta.height}, ${mode})`);
};

await mkdir(outDir, { recursive: true });
for (const asset of ASSETS) await build(asset);
console.log(`\n${ASSETS.length} visuels écrits dans public/assets/pinterest`);
