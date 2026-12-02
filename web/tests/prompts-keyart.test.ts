import { describe, expect, it } from "vitest";
import {
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/PromptsKeyArt";
import {
  blocks,
  masterPrompt,
  negatives,
  palette,
  scenes,
  variables,
} from "@/components/pages/keyartPrompts";
import { routes } from "@/lib/routes";
import sitemap from "@/app/sitemap";

describe("page prompts key art", () => {
  it("garde un titre et une description dans les limites SEO", () => {
    expect(pageMeta.title.length).toBeLessThanOrEqual(60);
    expect(pageMeta.description.length).toBeLessThanOrEqual(155);
  });

  it("décrit dix scènes nommées, sans préfixe dupliqué", () => {
    expect(scenes).toHaveLength(10);
    expect(new Set(scenes.map((s) => s.name)).size).toBe(10);
    for (const scene of scenes) {
      expect(scene.text).not.toMatch(/^SCENE:/);
      expect(scene.text).toContain("No text, no logo.");
    }
  });

  it("garde le prompt maître et ses garde-fous", () => {
    expect(masterPrompt).toContain("one single vanishing point");
    expect(masterPrompt).toContain("30 percent");
    expect(masterPrompt.endsWith("No text, no logo.")).toBe(true);
    expect(negatives).toContain("no pastel wash");
    expect(palette).toHaveLength(6);
    expect(blocks).toHaveLength(7);
    expect(variables).toHaveLength(7);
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
