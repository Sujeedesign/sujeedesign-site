import { describe, expect, it } from "vitest";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { CONTENT, DEFAULT_LANG, aeo, faqItems, pageMeta } from "@/components/pages/keyartContent";
import {
  ACTORS,
  CAMERA,
  EXCLUSIONS,
  FINAL_LINE,
  FORMATS,
  FRAMINGS,
  PALETTE_BLOCK,
  STYLE,
  TECHNIQUE,
  actorDraft,
  buildPrompt,
  buildSubject,
  buildSubjectFromDraft,
  warningsFor,
} from "@/components/pages/keyartV3";
import { routes } from "@/lib/routes";
import sitemap from "@/app/sitemap";

const blocs = (prompt: string) => prompt.trimEnd().split("\n\n");

describe("page composeur key art", () => {
  it("garde un titre et une description dans les limites SEO", () => {
    expect(pageMeta.title.length).toBeLessThanOrEqual(60);
    expect(pageMeta.description.length).toBeLessThanOrEqual(155);
  });

  it("copie le socle au caractère près", () => {
    expect(STYLE).toContain("@Image1 is the style master, not inspiration.");
    expect(PALETTE_BLOCK).toContain("#6665A8");
    expect(TECHNIQUE).toContain("never around the figures");
    expect(TECHNIQUE).toContain("clean digital illustration");
    expect(TECHNIQUE).toContain("No brush marks");
    expect(EXCLUSIONS).toContain("no neon purple".replace("no ", ""));
    expect(EXCLUSIONS).toContain("airbrushed plastic skin");
    expect(CAMERA).toContain("low angle only");
    expect(CAMERA).toContain("no keystone");
    expect(FINAL_LINE).toBe("No text, no logo.");
  });

  it("décrit quatre acteurs dont le sujet reconstruit est identique", () => {
    expect(ACTORS).toHaveLength(4);
    for (const actor of ACTORS) {
      expect(buildSubject(actor)).toBe(actor.subject);
    }
  });

  it("respecte l'ordre des dix blocs", () => {
    const prompt = buildPrompt({
      format: "4:5",
      framing: "american",
      subject: ACTORS[0]!.subject,
      background: ACTORS[0]!.background,
    });
    const liste = blocs(prompt);
    expect(liste).toHaveLength(10);
    expect(liste[0]).toBe(STYLE);
    expect(liste[1]!.startsWith("FORMAT: vertical 4:5")).toBe(true);
    expect(liste[2]).toBe(PALETTE_BLOCK);
    expect(liste[3]).toBe(TECHNIQUE);
    expect(liste[4]).toBe(EXCLUSIONS);
    expect(liste[5]).toBe(CAMERA);
    expect(liste[6]!.startsWith("FRAMING: medium shot")).toBe(true);
    expect(liste[7]!.startsWith("SUBJECT: ")).toBe(true);
    expect(liste[8]!.startsWith("BACKGROUND: ")).toBe(true);
    expect(liste[9]).toBe(FINAL_LINE);
    expect(prompt.endsWith("No text, no logo.\n")).toBe(true);
  });

  it("sort les 80 combinaisons sans bloc vide ni virgule double", () => {
    let total = 0;
    for (const format of FORMATS) {
      for (const framing of FRAMINGS) {
        for (const actor of ACTORS) {
          const prompt = buildPrompt({
            format: format.key,
            framing: framing.key,
            subject: actor.subject,
            background: actor.background,
          });
          total += 1;
          expect(prompt).not.toMatch(/\n\n\n/);
          expect(prompt).not.toMatch(/,\s*,/);
          expect(prompt).not.toMatch(/[ \t]+,/);
          expect(prompt).not.toMatch(/\n /);
          expect(prompt).not.toMatch(/[\u2018\u2019\u201C\u201D\u2014]/);
          expect(blocs(prompt)).toHaveLength(10);
        }
      }
    }
    expect(total).toBe(80);
  });

  it("ne change que la ligne FRAMING quand le cadrage change", () => {
    const base = buildPrompt({
      format: "4:5",
      framing: "american",
      subject: ACTORS[1]!.subject,
      background: ACTORS[1]!.background,
    });
    for (const framing of FRAMINGS) {
      if (framing.key === "american") continue;
      const autre = buildPrompt({
        format: "4:5",
        framing: framing.key,
        subject: ACTORS[1]!.subject,
        background: ACTORS[1]!.background,
      });
      const a = blocs(base);
      const b = blocs(autre);
      const ecarts = a.map((ligne, index) => (ligne === b[index] ? null : index)).filter((i) => i !== null);
      expect(ecarts).toEqual([6]);
    }
  });

  it("ne change que la ligne FORMAT quand le format change", () => {
    const base = buildPrompt({
      format: "4:5",
      framing: "close",
      subject: ACTORS[2]!.subject,
      background: ACTORS[2]!.background,
    });
    for (const format of FORMATS) {
      if (format.key === "4:5") continue;
      const autre = buildPrompt({
        format: format.key,
        framing: "close",
        subject: ACTORS[2]!.subject,
        background: ACTORS[2]!.background,
      });
      const a = blocs(base);
      const b = blocs(autre);
      const ecarts = a.map((ligne, index) => (ligne === b[index] ? null : index)).filter((i) => i !== null);
      expect(ecarts).toEqual([1]);
    }
  });

  it("garde le nom et les traits dans le sujet du composeur", () => {
    expect(
      buildSubjectFromDraft({
        nom: "Nayanthara",
        traits: "cheveux longs, bindi",
        outfit: "",
        posture: "pistolet tenu bas, marche",
      }),
    ).toBe("Nayanthara, cheveux longs, bindi, pistolet tenu bas, marche.");
    expect(
      buildSubjectFromDraft({ nom: "", traits: "cheveux longs", outfit: "", posture: "" }),
    ).toBe("cheveux longs.");
    expect(
      buildSubjectFromDraft({ nom: "", traits: "", outfit: "", posture: "" }),
    ).toBe("");
  });

  it("préremplit le composeur avec le premier acteur, sans répéter son nom", () => {
    const premier = ACTORS[0]!;
    const brouillon = actorDraft(premier);
    expect(brouillon.nom).toBe(premier.nom);
    expect(brouillon.traits.startsWith(premier.nom)).toBe(false);
    expect(buildSubjectFromDraft(brouillon)).toBe(premier.subject);

    // Les autres acteurs dont les traits commencent par le nom se reconstruisent aussi.
    for (const actor of ACTORS.slice(1)) {
      if (!actor.traits.startsWith(actor.nom)) continue;
      expect(buildSubjectFromDraft(actorDraft(actor))).toBe(actor.subject);
    }
  });

  it("supprime le champ vide avec sa virgule", () => {
    expect(
      buildSubject({
        traits: "Nayanthara, hair in a low bun",
        outfit: "",
        posture: "pistol held low",
      }),
    ).toBe("Nayanthara, hair in a low bun, pistol held low.");
    expect(buildSubject({ traits: "", outfit: " ", posture: "" })).toBe("");
  });

  it("avertit sur le format et sur le gros plan chargé", () => {
    const calme = warningsFor({
      format: "4:5",
      framing: "american",
      subject: ACTORS[0]!.subject,
      background: ACTORS[0]!.background,
    });
    expect(calme).toHaveLength(0);

    const charge = warningsFor({
      format: "16:9",
      framing: "close",
      subject: ACTORS[0]!.subject,
      background: ACTORS[0]!.background,
    });
    expect(charge.map((a) => a.id)).toEqual(["format", "close"]);
  });

  it("propose une FAQ unique, sans doublon avec le bloc En bref", () => {
    const questions = [aeo.question, ...faqItems.map((f) => f.question)];
    expect(new Set(questions).size).toBe(questions.length);
    expect(questions.length).toBeGreaterThanOrEqual(6);
  });

  it("inscrit la page dans le sitemap", async () => {
    const entries = await sitemap();
    expect(entries.map((entry) => entry.url)).toContain(
      `https://sujeedesign.com${routes.promptsKeyArtGta}`,
    );
  });
});

describe("modèle unique, référence, galerie", () => {
  it("annonce un seul modèle et la référence obligatoire", async () => {
    const { IMAGE_MODEL, REFERENCE_RULE } = await import("../components/pages/keyartV3");
    expect(IMAGE_MODEL).toBe("GPT Image 2.6");
    expect(REFERENCE_RULE).toContain("@Image1");
    expect(REFERENCE_RULE).toContain("@Image2");

    const page = await readFile(
      join(process.cwd(), "components/pages/PromptsKeyArt.tsx"),
      "utf8",
    );
    expect(CONTENT.fr.rules.modelTitle).toContain("Un seul modèle");
    expect(CONTENT.fr.rules.refTitle).toContain("Une référence obligatoire");
    expect(CONTENT.en.rules.modelTitle).toContain("One model only");
    expect(page).toContain('id="galerie"');
  });

  it("ajoute @Image2 au sujet seulement si une photo de visage est jointe", () => {
    const base = {
      format: "4:5" as const,
      framing: "waist" as const,
      subject: "Sarah Connor",
      background: "gas station at dusk",
    };
    const sans = buildPrompt(base);
    const avec = buildPrompt({ ...base, faceRef: true });
    expect(sans).toContain("SUBJECT: Sarah Connor");
    expect(sans).not.toContain("@Image2");
    expect(avec).toContain("@Image2 is the face reference");
    expect(avec.split("\n\n").length).toBe(sans.split("\n\n").length);
  });

  it("n’affiche plus les dimensions des visuels", async () => {
    const page = await readFile(
      join(process.cwd(), "components/pages/PromptsKeyArt.tsx"),
      "utf8",
    );
    expect(page).not.toContain("2008 × 1130");
    expect(page).not.toContain("JPG 2008");
    const content = await readFile(
      join(process.cwd(), "components/pages/keyartContent.ts"),
      "utf8",
    );
    expect(content).not.toContain("2008 × 1130");
  });

  it("sert la référence téléchargeable de la série", async () => {
    const chemin = join(process.cwd(), "public/assets/keyart/reference.jpg");
    const { size } = await stat(chemin);
    expect(size).toBeGreaterThan(150000);
  });

  it("livre les quatre key arts de la galerie", async () => {
    const files = [
      "serie-ajith",
      "serie-anupama",
      "serie-nayanthara",
      "serie-trishavijay",
      "serie-rajini",
      "serie-samantha",
      "serie-trisha",
    ];
    for (const file of files) {
      const jpg = join(process.cwd(), `public/assets/keyart/${file}.jpg`);
      const webp = join(process.cwd(), `public/assets/keyart/${file}.webp`);
      expect((await stat(jpg)).size).toBeGreaterThan(150000);
      expect((await stat(webp)).size).toBeGreaterThan(50000);
    }
  });

  it("affiche la galerie en 16:9 avec les originaux, pas les crops 4:5", async () => {
    const page = await readFile("components/pages/PromptsKeyArt.tsx", "utf8");
    expect(page).toContain("wide-${slug}.jpg");
    expect(page).toContain("/assets/keyart/wide-");
    expect(page).not.toContain("/assets/keyart/serie-${slug}.jpg");
    const css = await readFile("components/pages/PromptsKeyArt.module.css", "utf8");
    const bloc = css.slice(css.indexOf(".wallCard {"));
    expect(bloc.slice(0, 260)).toContain("aspect-ratio: 16 / 9");
    expect(bloc.slice(0, 260)).toContain("border-radius: var(--r)");
    for (const file of ["ajith","anupama","nayanthara","trishavijay","rajini","samantha","trisha"]) {
      const jpg = join(process.cwd(), `public/assets/keyart/wide-${file}.jpg`);
      expect((await stat(jpg)).size).toBeGreaterThan(60000);
    }
  });
});

describe("page bilingue", () => {
  it("parle anglais par défaut", () => {
    expect(DEFAULT_LANG).toBe("en");
    expect(pageMeta.title).toBe(CONTENT.en.meta.title);
    expect(aeo.question).toBe(CONTENT.en.aeo.question);
    expect(faqItems[0]!.question).toBe(CONTENT.en.faq[0]!.question);
  });

  it("couvre exactement les mêmes clés en français et en anglais", () => {
    const keys = (value: unknown, prefix = ""): string[] =>
      value && typeof value === "object"
        ? Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
            keys(child, `${prefix}${key}.`),
          )
        : [`${prefix}${value as string}`.replace(/=.+$/, "")];
    const fr = Object.keys(CONTENT.fr as Record<string, unknown>);
    const en = Object.keys(CONTENT.en as Record<string, unknown>);
    expect(en).toEqual(fr);
    expect(keys(CONTENT.en).length).toBe(keys(CONTENT.fr).length);
    expect(CONTENT.fr.faq).toHaveLength(CONTENT.en.faq.length);
    expect(CONTENT.fr.traps.items).toHaveLength(CONTENT.en.traps.items.length);
    expect(CONTENT.fr.method.steps).toHaveLength(CONTENT.en.method.steps.length);
  });

  it("garde les prompts en anglais, quelle que soit la langue de l’interface", async () => {
    const { buildPrompt } = await import("../components/pages/keyartV3");
    const prompt = buildPrompt({
      format: "4:5",
      framing: "american",
      subject: "Sarah Connor",
      background: "gas station at dusk",
    });
    expect(prompt).toContain("No text, no logo.");
    expect(prompt).not.toMatch(/[àâçéèêëîïôûùüÿœ]/i);
    // Les libellés d'interface sont traduits, le prompt ne l'est jamais.
    expect(CONTENT.fr.composer.framings.american.label).toBe("Plan américain");
    expect(CONTENT.en.composer.framings.american.label).toBe("American shot");
  });

  it("expose un sélecteur à deux drapeaux, bascule au survol et au clic", async () => {
    const switcher = await readFile("components/pages/KeyArtLang.tsx", "utf8");
    expect(switcher).toContain("FlagFR");
    expect(switcher).toContain("FlagEN");
    expect(switcher).toContain("onMouseEnter");
    expect(switcher).toContain("onClick");
    expect(switcher).toContain('aria-label={c.sw[item]}');
    // Drapeaux ronds, sans code texte sous le drapeau.
    expect(switcher).not.toContain("langCode");
    expect(switcher).toContain('preserveAspectRatio="xMidYMid slice"');
    const css = await readFile("components/pages/PromptsKeyArt.module.css", "utf8");
    expect(css).toContain(".langSwitch {");
    expect(css).toContain("position: fixed");
    expect(css).toContain(".langBtn svg {");
  });
});
