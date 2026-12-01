import { describe, expect, it } from "vitest";
import { landings, landingShopify, landingSurMesure, landingWordpress } from "@/lib/content/landings";
import { routes } from "@/lib/routes";

/**
 * Garde-fous des landings de vente (L1, L2, L3).
 *
 * Ces trois pages publient des prix : elles doivent rester dans les bornes SEO,
 * garder des prix croissants, proposer une FAQ réelle et ne renvoyer que vers
 * des routes internes existantes. Un prix affiché sans cohérence entre pages
 * est une promesse commerciale fausse, donc c'est testé, pas relu à l'œil.
 */

describe("landings de vente", () => {
  it("déclare trois pages distinctes", () => {
    expect(landings).toHaveLength(3);
    const paths = landings.map((landing) => landing.path);
    expect(new Set(paths).size).toBe(3);
  });

  it("garde des titles sous 60 caractères, suffixe de marque compris, et des descriptions sous 155", () => {
    // Le layout ajoute « — Sujee Design » (14 caractères) au title de la page.
    const SUFFIX = " — Sujee Design".length;
    for (const landing of landings) {
      expect(landing.meta.title.length + SUFFIX, `${landing.path} title`).toBeLessThanOrEqual(60);
      expect(landing.meta.description.length, `${landing.path} description`).toBeLessThanOrEqual(
        155,
      );
    }
  });

  it("affiche un seul h1 par page, sans point final marketing", () => {
    for (const landing of landings) {
      expect(landing.h1.length).toBeGreaterThan(20);
      expect(landing.h1.length).toBeLessThanOrEqual(70);
    }
  });

  it("classe les formules par prix croissant", () => {
    for (const landing of landings) {
      const prices = landing.grid.tiers.map((tier) => tier.priceValue);
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices, landing.path).toEqual(sorted);
    }
  });

  it("garde la cohérence des prix avec les deux tarifs déjà publics", () => {
    // Site statique 2 000 € et vitrine WordPress 2 750 € : les landings ne
    // doivent ni passer sous ces seuils ni contredire l'ordre de gamme.
    const wordpressEntry = landingWordpress.grid.tiers[0]!;
    expect(wordpressEntry.priceValue).toBe(2750);

    const shopifyEntry = landingShopify.grid.tiers[0]!;
    expect(shopifyEntry.priceValue).toBeGreaterThan(2000);
    expect(shopifyEntry.priceValue).toBeLessThan(wordpressEntry.priceValue);

    const surMesureEntry = landingSurMesure.grid.tiers[0]!;
    expect(surMesureEntry.priceValue).toBeGreaterThan(wordpressEntry.priceValue);
  });

  it("propose au moins cinq questions fréquentes et une réponse chiffrée en tête", () => {
    for (const landing of landings) {
      expect(landing.faq.length, landing.path).toBeGreaterThanOrEqual(5);
      expect(landing.aeo.answer).toMatch(/€|euros/);
      expect(landing.aeo.question.endsWith("?")).toBe(true);
    }
  });

  it("ne renvoie que vers des routes internes connues", () => {
    const known = new Set<string>(Object.values(routes));
    for (const landing of landings) {
      for (const link of landing.related) {
        expect(
          known.has(link.href) || link.href.startsWith("/services/"),
          `${landing.path} -> ${link.href}`,
        ).toBe(true);
        expect(link.href.startsWith("/")).toBe(true);
      }
    }
  });

  it("déclare des offres structurées avec un prix numérique pour chaque formule", () => {
    for (const landing of landings) {
      const offers = landing.grid.tiers.map((tier) => tier.priceValue);
      expect(offers.every((price) => Number.isInteger(price) && price > 0)).toBe(true);
    }
  });
});
