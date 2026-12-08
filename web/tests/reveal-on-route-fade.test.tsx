import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const nav = vi.hoisted(() => ({ pathname: "/a" }));

vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));

import { RevealOnRoute } from "@/components/site/RevealOnRoute";

function Page() {
  return (
    <div className="page-fade">
      <RevealOnRoute />
      <p>contenu</p>
    </div>
  );
}

describe("fondu d'entrée à la navigation", () => {
  beforeEach(() => {
    nav.pathname = "/a";
    document.body.innerHTML = "";
  });

  it("ne joue pas au premier chargement", () => {
    render(<Page />);
    const page = document.querySelector(".page-fade")!;
    expect(page.classList.contains("route-fade")).toBe(false);
  });

  it("rejoue le fondu après un changement de route", () => {
    const { rerender } = render(<Page />);
    const page = document.querySelector(".page-fade")!;
    expect(page.classList.contains("route-fade")).toBe(false);

    nav.pathname = "/b";
    rerender(<Page />);

    expect(page.classList.contains("route-fade")).toBe(true);
  });
});
