import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { BudgetSiteCalculator } from "@/components/BudgetSiteCalculator";
import {
  CalculateurBudgetSite,
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/CalculateurBudgetSite";
import { OPTIONS_SITE, PROJETS, computeSiteBudget, formatRange } from "@/lib/budget-site";
import { routes } from "@/lib/routes";
import sitemap from "@/app/sitemap";

describe("règles de calcul du budget site", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("additionne les bornes sans les arrondir", () => {
    // WordPress 2 000 à 3 500 + charte 900 à 2 500.
    expect(computeSiteBudget("wordpress", ["charte"])?.range).toEqual({ low: 2900, high: 6000 });
  });

  it("ne renvoie aucun résultat sans point de départ", () => {
    expect(computeSiteBudget(null, [])).toBeNull();
    expect(computeSiteBudget(null, ["charte"])).toBeNull();
  });

  it("cumule toutes les options", () => {
    const result = computeSiteBudget("statique", OPTIONS_SITE.map((option) => option.id));
    // 1 500 + 900 + 1 500 + 250 + 300 + 1 000 + 500 = 5 950
    // 2 500 + 2 500 + 4 000 + 500 + 800 + 1 500 + 1 000 = 12 800
    expect(result?.range).toEqual({ low: 5950, high: 12800 });
    expect(result?.lines).toHaveLength(OPTIONS_SITE.length + 1);
  });

  it("garde les fourchettes de la grille du CRM", () => {
    expect(PROJETS.map((projet) => [projet.id, projet.range.low, projet.range.high])).toEqual([
      ["landing", 1000, 1500],
      ["statique", 1500, 2500],
      ["wordpress", 2000, 3500],
      ["shopify", 3000, 5000],
      ["refonte", 3000, 6000],
    ]);
    expect(OPTIONS_SITE.map((option) => [option.id, option.range.low, option.range.high])).toEqual([
      ["charte", 900, 2500],
      ["identite", 1500, 4000],
      ["photo", 250, 500],
      ["reseaux", 300, 800],
      ["campagne", 1000, 1500],
      ["evolution", 500, 1000],
    ]);
  });

  it("produit un récapitulatif qui rappelle que ce n'est pas un devis", () => {
    const recap = computeSiteBudget("landing", [])?.recap ?? "";
    expect(recap).toContain(formatRange({ low: 1000, high: 1500 }));
    expect(recap).toContain("Ce n'est pas un devis");
  });
});

describe("composant calculateur site", () => {
  it("verrouille les options tant qu'aucun palier n'est choisi", () => {
    const { container } = render(<BudgetSiteCalculator />);
    expect(screen.getByRole("status")).toHaveTextContent("Choisissez un point de départ");
    for (const input of container.querySelectorAll<HTMLInputElement>('input[name="site-options"]')) {
      expect(input.disabled).toBe(true);
    }
  });

  it("affiche la fourchette du palier puis celle des options", () => {
    const { container } = render(<BudgetSiteCalculator />);

    const wordpress = container.querySelector<HTMLInputElement>('input[value="wordpress"]');
    if (!wordpress) throw new Error("palier WordPress absent");
    fireEvent.click(wordpress);
    expect(screen.getByRole("status")).toHaveTextContent("2 000 €");
    expect(screen.getByRole("status")).toHaveTextContent("3 500 €");

    const charte = container.querySelector<HTMLInputElement>('input[value="charte"]');
    if (!charte) throw new Error("option charte absente");
    fireEvent.click(charte);
    expect(screen.getByRole("status")).toHaveTextContent("2 900 €");
    expect(screen.getByRole("status")).toHaveTextContent("6 000 €");
  });
});

describe("page calculateur site", () => {
  it("garde le title et la description dans les bornes", () => {
    expect(`${pageMeta.title} — Sujee Design`.length).toBeLessThanOrEqual(60);
    expect(pageMeta.description.length).toBeLessThanOrEqual(155);
    expect(aeo.answer.length).toBeGreaterThan(200);
  });

  it("rend quatre tableaux et la FAQ côté serveur", () => {
    const { container } = render(<CalculateurBudgetSite />);
    const tables = container.querySelectorAll("table");
    expect(tables).toHaveLength(4);
    expect(tables[0]?.querySelectorAll("tbody tr")).toHaveLength(PROJETS.length);
    expect(tables[3]?.querySelectorAll("tbody tr")).toHaveLength(5);
    expect(container.querySelectorAll("details")).toHaveLength(faqItems.length);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
  });

  it("garde le sommaire avant le texte : sans lui, .prose tombe dans la colonne de 190 px", () => {
    const source = readFileSync(
      resolve(process.cwd(), "components/pages/CalculateurBudgetSite.tsx"),
      "utf8",
    );
    const toc = source.indexOf('className="toc"');
    const prose = source.indexOf('className="prose"');
    expect(toc).toBeGreaterThan(-1);
    expect(prose).toBeGreaterThan(toc);
  });

  it("pointe vers le guide des prix, le cahier des charges et le service", () => {
    const { container } = render(<CalculateurBudgetSite />);
    const hrefs = Array.from(container.querySelectorAll("a")).map((link) => link.getAttribute("href"));
    expect(hrefs).toContain(routes.guidePrixSite);
    expect(hrefs).toContain(routes.modeleCahierDesCharges);
    expect(hrefs).toContain(routes.calculateurBudgetIdentite);
    expect(hrefs).toContain(routes.contact);
    expect(hrefs.some((href) => href?.startsWith("/services/"))).toBe(true);
  });

  it("figure dans le sitemap", async () => {
    const entries = await sitemap();
    expect(entries.map((entry) => entry.url)).toContain(
      `https://sujeedesign.com${routes.calculateurBudgetSite}`,
    );
  });
});
