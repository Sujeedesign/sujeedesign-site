import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { IdentiteBriefGenerator } from "@/components/IdentiteBriefGenerator";
import { TrackCtas } from "@/components/site/TrackCtas";
import { CONSENT_KEY, flushEvents, trackEvent } from "@/lib/analytics";

type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  __sdQueue?: [string, Record<string, unknown>][];
};

function poserGtag() {
  const gtag = vi.fn();
  (window as GtagWindow).gtag = gtag;
  return gtag;
}

describe("mesure GA4 : file d'attente avant le chargement de gtag", () => {
  beforeEach(() => {
    delete (window as GtagWindow).gtag;
    delete (window as GtagWindow).__sdQueue;
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("garde un événement émis avant gtag puis le rejoue une seule fois", () => {
    window.localStorage.setItem(CONSENT_KEY, "granted");
    trackEvent("calculateur_ouvert", { page: "/ressources/calculateur-budget-identite" });
    expect((window as GtagWindow).__sdQueue).toHaveLength(1);
    expect((window as GtagWindow).gtag).toBeUndefined();

    const gtag = poserGtag();
    flushEvents();

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "calculateur_ouvert", {
      page: "/ressources/calculateur-budget-identite",
    });
    expect((window as GtagWindow).__sdQueue).toHaveLength(0);

    // Un second flush ne renvoie rien : pas de double comptage.
    flushEvents();
    expect(gtag).toHaveBeenCalledTimes(1);
  });

  it("ne met rien en file sans consentement", () => {
    trackEvent("brief_identite_genere", { page: "/x" });
    expect((window as GtagWindow).__sdQueue).toBeUndefined();
  });

  it("envoie directement quand gtag est déjà installé", () => {
    const gtag = poserGtag();
    trackEvent("lead_envoye", { page: "/contact", reference: "DEM-2026-0001" });
    expect(gtag).toHaveBeenCalledWith("event", "lead_envoye", {
      page: "/contact",
      reference: "DEM-2026-0001",
    });
  });
});

describe("intentions de contact, sur toutes les pages", () => {
  beforeEach(() => {
    delete (window as GtagWindow).__sdQueue;
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("mesure le clic vers /contact avec la page d'origine", () => {
    const gtag = poserGtag();
    render(
      <>
        <TrackCtas />
        <a href="/contact?projet=site" onClick={(event) => event.preventDefault()}>
          Parler de mon projet
        </a>
        <a href="/guides/prix-site-internet" onClick={(event) => event.preventDefault()}>
          Guide des prix
        </a>
      </>,
    );

    fireEvent.click(screen.getByText("Parler de mon projet"));
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "cta_devis_clique", {
      page: window.location.pathname,
      cible: "/contact?projet=site",
    });

    // Un lien interne ordinaire ne compte pas comme conversion.
    fireEvent.click(screen.getByText("Guide des prix"));
    expect(gtag).toHaveBeenCalledTimes(1);
  });

  it("distingue le mail et le téléphone, et ignore contact depuis /contact", () => {
    const gtag = poserGtag();
    render(
      <>
        <TrackCtas />
        <a href="mailto:hello@sujeedesign.com" onClick={(event) => event.preventDefault()}>
          Écrire
        </a>
        <a href="tel:+33651517463" onClick={(event) => event.preventDefault()}>
          Appeler
        </a>
      </>,
    );

    fireEvent.click(screen.getByText("Écrire"));
    expect(gtag).toHaveBeenCalledWith("event", "contact_mail_clique", {
      page: window.location.pathname,
    });

    fireEvent.click(screen.getByText("Appeler"));
    expect(gtag).toHaveBeenCalledTimes(2);
    expect(gtag).toHaveBeenLastCalledWith("event", "contact_tel_clique", {
      page: window.location.pathname,
    });
  });
});

describe("brief_identite_genere", () => {
  beforeEach(() => {
    delete (window as GtagWindow).__sdQueue;
    window.localStorage.clear();
    vi.restoreAllMocks();
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });
  });

  it("ne part pas au premier champ saisi, mais à l'export du brief", async () => {
    const gtag = poserGtag();
    render(<IdentiteBriefGenerator />);

    // Premier champ rempli : l'outil est utilisé, le brief n'existe pas encore.
    fireEvent.change(screen.getByPlaceholderText(/Atelier Marceau/i), {
      target: { value: "Atelier Marceau, menuiserie sur mesure" },
    });
    expect(gtag).not.toHaveBeenCalledWith("event", "brief_identite_genere", expect.anything());

    fireEvent.click(screen.getByText("Copier le brief"));
    await waitFor(() =>
      expect(gtag).toHaveBeenCalledWith(
        "event",
        "brief_identite_genere",
        expect.objectContaining({ page: "/ressources/generateur-brief-identite", moment: "export" }),
      ),
    );
  });
});
