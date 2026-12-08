import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { GenerateurCharte, aeo, faqItems, pageMeta } from "@/components/pages/GenerateurCharte";
import { routes } from "@/lib/routes";
import { pageUpdated } from "@/lib/content/freshness";
import sitemap from "@/app/sitemap";

describe("générateur de charte", () => {
  it("respecte les limites de balises", () => {
    expect(pageMeta.title.length).toBeLessThanOrEqual(60);
    expect(pageMeta.description.length).toBeLessThanOrEqual(155);
    expect(pageMeta.description.length).toBeGreaterThanOrEqual(120);
    expect(aeo.answer.length).toBeGreaterThan(200);
  });

  it("rend un seul H1, l'outil et la FAQ", () => {
    const { container } = render(<GenerateurCharte />);
    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(container.querySelectorAll("details")).toHaveLength(faqItems.length);
    expect(container.querySelectorAll("h2").length).toBeGreaterThanOrEqual(4);
    expect(container).toHaveTextContent("dix tons");
  });

  it("maille vers les guides et la prestation", () => {
    const { container } = render(<GenerateurCharte />);
    const liens = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(liens).toContain(routes.guidePrixCharte);
    expect(liens).toContain(routes.testContraste);
    expect(liens).toContain(routes.testerSonLogo);
    expect(liens).toContain("/services/identite-de-marque");
  });

  it("est inscrit au sitemap avec la bonne fraîcheur", async () => {
    const entries = await sitemap();
    const entry = entries.find((e) => e.url === `https://sujeedesign.com${routes.generateurCharte}`);
    expect(entry).toBeDefined();
    expect(entry?.lastModified).toBeInstanceOf(Date);
    expect(pageUpdated(routes.generateurCharte).toISOString().slice(0, 10)).toBe("2026-12-08");
  });
});
