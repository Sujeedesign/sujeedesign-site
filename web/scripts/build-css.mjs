/**
 * Concatène les feuilles de `public/assets` en une seule `app.css`.
 *
 * Pourquoi : le layout chargeait 6 feuilles bloquantes (fonts, site, light, ds,
 * anim, article) = 6 requêtes aller-retour avant le premier rendu. L'ordre de
 * concaténation est exactement l'ordre des <link>, donc la cascade CSS est
 * identique à l'octet près : aucun risque de régression visuelle.
 *
 * Lancé par `prebuild` et par `npm run css` (à relancer après toute édition
 * manuelle d'une feuille source).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";

import { minifyCss } from "./minify-css.mjs";

const ASSETS = path.join(process.cwd(), "public", "assets");
const SOURCES = ["fonts.css", "site.css", "light.css", "ds.css", "anim.css", "article.css"];

let out = "/* app.css — généré par scripts/build-css.mjs, ne pas éditer à la main. */\n";
let total = 0;

for (const file of SOURCES) {
  const css = readFileSync(path.join(ASSETS, file), "utf8");
  const open = (css.match(/\{/g) || []).length;
  const close = (css.match(/\}/g) || []).length;
  if (open !== close) {
    throw new Error(`${file}: accolades déséquilibrées (${open} { / ${close} }), concaténation refusée`);
  }
  out += `\n/* ==== ${file} ==== */\n` + css.trimEnd() + "\n";
  total += css.length;
}

/* La feuille est bloquante au premier rendu : chaque octet passe avant le
   premier paint. Les commentaires et l'indentation représentaient 48 Ko bruts
   (14 Ko gzip) pour zéro effet visuel ; `minifyCss` les retire sans toucher aux
   sélecteurs ni aux valeurs (voir scripts/minify-css.mjs). */
const minified = minifyCss(out);
const gz = (s) => gzipSync(s, { level: 9 }).length;

writeFileSync(path.join(ASSETS, "app.css"), minified);
console.log(
  `app.css : ${SOURCES.length} feuilles, ${total} -> ${minified.length} octets ` +
    `(gzip ${gz(out)} -> ${gz(minified)})`,
);
