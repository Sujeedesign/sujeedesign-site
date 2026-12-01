import { describe, expect, it } from "vitest";
import { guidePrixCharte, guidePrixIdentite, guidesTarifs } from "@/lib/content/guides-tarifs";
import { routes } from "@/lib/routes";

/**
 * Garde-fous des guides de prix P9 (identité) et P10 (charte).
 *
 * Ces pages publient des prix : elles doivent rester dans les bornes SEO, citer
 * les mêmes montants que `/guides/prix-logo` et `/ressources/calculateur-budget-identite`,
 * et ne renvoyer que vers des routes internes connues.
 */

describe("guides de prix identité et charte", () => {
  it("déclare deux guides distincts", () => {
    expect(guidesTarifs).toHaveLength(2);
    expect(new Set(guidesTarifs.map((g) => g.path)).size).toBe(2);
  });

  it("garde des titles sous 60 caractères suffixe compris et des descriptions sous 155", () => {
    const SUFFIX = " — Sujee Design".length;
    for (const guide of guidesTarifs) {
      expect(guide.meta.title.length + SUFFIX, `${guide.path} title`).toBeLessThanOrEqual(60);
      expect(guide.meta.description.length, `${guide.path} description`).toBeLessThanOrEqual(155);
    }
  });

  it("affiche un h1 qui pose la question de prix", () => {
    for (const guide of guidesTarifs) {
      expect(guide.h1).toContain("Combien coûte");
      expect(guide.h1.endsWith("?")).toBe(true);
    }
  });

  it("donne une réponse chiffrée en tête de page et au moins cinq questions", () => {
    for (const guide of guidesTarifs) {
      expect(guide.aeo.answer).toMatch(/€/);
      expect(guide.faq.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("reste cohérent avec les prix déjà publics du guide logo", () => {
    // /guides/prix-logo publie : charte graphique 1 200 €, identité complète 2 200 €,
    // pack identité complet 3 200 €, rebranding 3 500 €, pack essentiel 1 900 €.
    const identite = guidePrixIdentite.tiers.rows.map((row) => row.prix);
    expect(identite).toEqual(["1 900 €", "2 200 €", "3 200 €", "3 500 €"]);

    const charte = guidePrixCharte.tiers.rows.map((row) => row.prix);
    expect(charte).toContain("1 200 €");
  });

  it("classe les prix par ordre croissant", () => {
    for (const guide of guidesTarifs) {
      const values = guide.tiers.rows.map((row) => Number(row.prix.replace(/[^\d]/g, "")));
      expect(values, guide.path).toEqual([...values].sort((a, b) => a - b));
    }
  });

  it("cite ses sources de marché datées", () => {
    for (const guide of guidesTarifs) {
      expect(guide.market.rows.length).toBeGreaterThanOrEqual(4);
      expect(guide.market.rows.every((row) => row.note.includes("2026"))).toBe(true);
    }
  });

  it("ne renvoie que vers des routes internes connues", () => {
    const known = new Set<string>(Object.values(routes));
    for (const guide of guidesTarifs) {
      for (const link of guide.related) {
        expect(known.has(link.href), `${guide.path} -> ${link.href}`).toBe(true);
      }
    }
  });

  it("expose des offres structurées avec un prix numérique", () => {
    for (const guide of guidesTarifs) {
      expect(guide.service.offers.length).toBeGreaterThanOrEqual(3);
      expect(guide.service.offers.every((offer) => offer.price > 0)).toBe(true);
    }
  });
});
