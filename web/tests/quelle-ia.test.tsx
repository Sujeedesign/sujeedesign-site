import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { faqItems, pageMeta } from "@/components/pages/QuelleIA";
import { pageUpdated } from "@/lib/content/freshness";
import { routes } from "@/lib/routes";

/**
 * Garde-fous du guide IA.
 *
 * La page publie des prix d'API : elle doit rester dans les bornes SEO, dater sa
 * mise à jour, fournir au moins cinq questions structurées et une couverture
 * réellement présente dans le dépôt.
 */

const SUFFIX = " — Sujee Design".length;

describe("guide quelle IA choisir", () => {
  it("respecte les bornes de title et de description, suffixe compris", () => {
    expect(pageMeta.title.length + SUFFIX).toBeLessThanOrEqual(60);
    expect(pageMeta.description.length).toBeLessThanOrEqual(155);
  });

  it("expose au moins cinq questions fréquentes avec une réponse", () => {
    expect(faqItems.length).toBeGreaterThanOrEqual(5);
    for (const item of faqItems) {
      expect(item.question.length).toBeGreaterThan(12);
      expect(item.answer.length).toBeGreaterThan(80);
    }
  });

  it("est datée au 8 décembre 2026 dans la fraîcheur du contenu", () => {
    expect(pageUpdated(routes.guideQuelleIA).toISOString().slice(0, 10)).toBe("2026-12-08");
  });

  it("publie sa couverture aux trois largeurs", () => {
    for (const width of [480, 800, 1200]) {
      const file = path.join(
        process.cwd(),
        "public/assets/img/covers",
        `ia-${width}.webp`,
      );
      expect(existsSync(file), file).toBe(true);
    }
  });
});
