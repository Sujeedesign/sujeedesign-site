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
import path from "node:path";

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

writeFileSync(path.join(ASSETS, "app.css"), out);
console.log(`app.css : ${SOURCES.length} feuilles, ${total} -> ${out.length} octets`);
