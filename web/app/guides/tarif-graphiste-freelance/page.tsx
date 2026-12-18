import type { Metadata } from "next";
import {
  GuideTarifGraphiste,
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/GuideTarifGraphiste";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { FloatingCta } from "@/components/site/FloatingCta";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/routes";
import {
  articleNode,
  breadcrumbNode,
  faqNode,
  pageGraph,
  webPageNode,
} from "@/lib/structured-data";

const PATH = routes.guideTarifGraphiste;

export const metadata: Metadata = pageMetadata(
  pageMeta,
  PATH,
  "/assets/img/og/og-tarif-graphiste-freelance.jpg",
);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          articleNode(
            PATH,
            pageMeta.title,
            pageMeta.description,
            "2026-12-17T09:00:00+01:00",
            "2026-12-17T09:00:00+01:00",
          ),
          // La réponse « En bref » est visible en haut de page : elle entre en tête du FAQPage.
          faqNode(PATH, [aeo, ...faqItems]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Tarif d'un graphiste freelance", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GuideTarifGraphiste />
      </main>

      <FloatingCta
        sujet="Guide · Tarif graphiste freelance"
        titre="Un tarif clair, un périmètre écrit"
        texte="Le guide donne les fourchettes. Le devis, lui, précise ce qui est livré, en combien de retouches et sous quels droits."
        libelle="Demander un devis"
        projet="logo"
      />
    </PageShell>
  );
}
