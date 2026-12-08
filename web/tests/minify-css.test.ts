import { describe, expect, it } from "vitest";

import { minifyCss } from "@/scripts/minify-css.mjs";

describe("minifyCss", () => {
  it("retire les commentaires", () => {
    expect(minifyCss("/* note */\n.a{color:red}")).toBe(".a{color:red}");
  });

  it("réduit les espaces et l'indentation", () => {
    expect(minifyCss(".a,\n  .b   {\n    color : red;\n}")).toBe(".a,.b{color : red;}");
  });

  it("laisse un espace entre deux sélecteurs descendants", () => {
    expect(minifyCss(".card .title{color:red}")).toBe(".card .title{color:red}");
    expect(minifyCss("a   :hover{color:red}")).toBe("a :hover{color:red}");
  });

  it("ne touche pas aux chaînes ni aux url()", () => {
    const css = `.a{content:"un  texte  /* pas un commentaire */"} .b{background:url("/x  y.png")}`;
    expect(minifyCss(css)).toBe(
      `.a{content:"un  texte  /* pas un commentaire */"} .b{background:url("/x  y.png")}`,
    );
  });

  it("sépare deux jetons collés par un commentaire", () => {
    // un commentaire ne doit jamais souder deux jetons
    expect(minifyCss("a/* x */b{color:red}")).toBe("a b{color:red}");
  });

  it("garde les media queries lisibles en un seul espace", () => {
    expect(minifyCss("@media (min-width: 861px) and (prefers-reduced-motion: no-preference){.a{color:red}}")).toBe(
      "@media (min-width: 861px) and (prefers-reduced-motion: no-preference){.a{color:red}}",
    );
  });
});
