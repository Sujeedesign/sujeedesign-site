import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { AgentIA, faqItems as faqAgent, pageMeta as metaAgent } from "@/components/pages/AgentIA";
import {
  CommentFonctionneIA,
  faqItems as faqFonctionne,
  pageMeta as metaFonctionne,
} from "@/components/pages/CommentFonctionneIA";
import { GlossaireIA, faqItems as faqGlossaire, pageMeta as metaGlossaire } from "@/components/pages/GlossaireIA";
import {
  IAPourEntreprise,
  faqItems as faqEntreprise,
  pageMeta as metaEntreprise,
} from "@/components/pages/IAPourEntreprise";
import { SERIE_IA } from "@/components/pages/IaSerie";
import { QuelleIA, faqItems as faqPilier, pageMeta as metaPilier } from "@/components/pages/QuelleIA";
import { UtiliserIA, faqItems as faqUtiliser, pageMeta as metaUtiliser } from "@/components/pages/UtiliserIA";
import { PAGE_UPDATED, pageUpdated } from "@/lib/content/freshness";
import { routes } from "@/lib/routes";

/**
 * Garde-fous du cluster IA (six pages).
 *
 * Ces pages publient des prix, des dates réglementaires et des définitions
 * techniques : bornes SEO, FAQ structurées, dates de fraîcheur et maillage
 * interne sont vérifiés à chaque build.
 */

const PAGES = [
  { path: routes.guideQuelleIA, meta: metaPilier, faq: faqPilier, component: "QuelleIA" },
  { path: routes.guideCommentFonctionneIA, meta: metaFonctionne, faq: faqFonctionne, component: "CommentFonctionneIA" },
  { path: routes.guideAgentIA, meta: metaAgent, faq: faqAgent, component: "AgentIA" },
  { path: routes.guideIAPourEntreprise, meta: metaEntreprise, faq: faqEntreprise, component: "IAPourEntreprise" },
  { path: routes.guideUtiliserIA, meta: metaUtiliser, faq: faqUtiliser, component: "UtiliserIA" },
  { path: routes.guideGlossaireIA, meta: metaGlossaire, faq: faqGlossaire, component: "GlossaireIA" },
];

const SUFFIX = " — Sujee Design".length;

describe("cluster IA", () => {
  it("déclare six routes distinctes, toutes connues de la table de routes", () => {
    const known = new Set<string>(Object.values(routes));
    expect(PAGES).toHaveLength(6);
    expect(new Set(PAGES.map((p) => p.path)).size).toBe(6);
    for (const page of PAGES) {
      expect(known.has(page.path), page.path).toBe(true);
    }
  });

  it("garde des titles sous 60 caractères suffixe compris et des descriptions sous 155", () => {
    for (const page of PAGES) {
      expect(page.meta.title.length + SUFFIX, `${page.path} title`).toBeLessThanOrEqual(60);
      expect(page.meta.description.length, `${page.path} description`).toBeLessThanOrEqual(155);
    }
  });

  it("fournit au moins cinq questions structurées par page", () => {
    for (const page of PAGES) {
      expect(page.faq.length, page.path).toBeGreaterThanOrEqual(5);
      for (const item of page.faq) {
        expect(item.question.length, page.path).toBeGreaterThan(12);
        expect(item.answer.length, page.path).toBeGreaterThan(80);
      }
    }
  });

  it("date chaque page au moins au 9 décembre 2026", () => {
    for (const page of PAGES) {
      // La valeur déclarée porte la date éditoriale ; pageUpdated la ramène au
      // dernier midi UTC passé, donc avant midi elle vaut encore la veille.
      expect(PAGE_UPDATED[page.path] >= "2026-12-08", page.path).toBe(true);
      expect(pageUpdated(page.path).getTime(), page.path).toBeLessThanOrEqual(Date.now());
      expect(pageUpdated(page.path).toISOString().slice(0, 10) >= "2026-12-08", page.path).toBe(true);
    }
  });

  it("expose une série sans doublon qui pointe vers les six pages", () => {
    expect(SERIE_IA).toHaveLength(6);
    const hrefs = SERIE_IA.map((item) => item.href);
    expect(new Set(hrefs).size).toBe(6);
    expect(new Set(hrefs)).toEqual(new Set(PAGES.map((p) => p.path)));
  });

  it("garde un sommaire dans la première colonne de la grille .legal", () => {
    // .legal est une grille 190px + 1fr : sans <nav class="toc"> en premier
    // enfant, le texte tombe dans la colonne de 190 px et les tableaux
    // débordent. La régression est invisible en test de rendu, d'où ce garde.
    for (const page of PAGES) {
      const file = path.join(process.cwd(), "components/pages", `${page.component}.tsx`);
      const source = readFileSync(file, "utf8");
      expect(source.includes('className="toc"'), page.path).toBe(true);
      expect(source.indexOf('className="toc"'), page.path).toBeLessThan(
        source.indexOf('className="prose"'),
      );
    }
  });

  it("expose les composants attendus", () => {
    expect(typeof QuelleIA).toBe("function");
    expect(typeof CommentFonctionneIA).toBe("function");
    expect(typeof AgentIA).toBe("function");
    expect(typeof IAPourEntreprise).toBe("function");
    expect(typeof UtiliserIA).toBe("function");
    expect(typeof GlossaireIA).toBe("function");
  });
});
