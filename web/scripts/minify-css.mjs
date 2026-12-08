/**
 * Minification CSS volontairement conservatrice, sans dépendance.
 *
 * Pourquoi pas esbuild/csso : ils ne sont pas des dépendances directes du
 * projet, et `npm ci` dans l'image refuse un paquet absent du lockfile. Cette
 * passe ne touche donc ni aux sélecteurs ni aux valeurs :
 *
 * 1. supprime les commentaires hors chaînes de caractères ;
 * 2. réduit toute suite d'espaces (espaces, tabulations, retours ligne) à un
 *    seul espace ;
 * 3. supprime l'espace qui suit `{`, `;`, `,` et celui qui précède `}`.
 *
 * Aucun espace n'est retiré autour de `:` ou `>`, donc un sélecteur descendant
 * comme `a :hover` garde son sens. Les chaînes (`content`, `url(...)` entre
 * guillemets) sont recopiées à l'identique.
 */
export function minifyCss(css) {
  const out = [];
  let i = 0;
  let quote = null;
  let pendingSpace = false;

  const flushSpace = (next) => {
    if (!pendingSpace) return;
    pendingSpace = false;
    if (next === "{" || next === ";" || next === "," || next === "}") return;
    const last = out.length ? out[out.length - 1] : "";
    if (!last || last === "{" || last === ";" || last === ",") return;
    out.push(" ");
  };

  while (i < css.length) {
    const c = css[i];

    if (quote) {
      out.push(c);
      if (c === "\\") {
        out.push(css[i + 1] ?? "");
        i += 2;
        continue;
      }
      if (c === quote) quote = null;
      i += 1;
      continue;
    }

    if (c === '"' || c === "'") {
      flushSpace(c);
      quote = c;
      out.push(c);
      i += 1;
      continue;
    }

    // commentaire
    if (c === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? css.length : end + 2;
      // un commentaire entre deux jetons vaut un espace
      pendingSpace = true;
      continue;
    }

    if (c === " " || c === "\t" || c === "\n" || c === "\r" || c === "\f") {
      pendingSpace = true;
      i += 1;
      continue;
    }

    flushSpace(c);
    out.push(c);
    i += 1;
  }

  return out.join("");
}
