import type { Metadata } from "next";
import {
  GuideLogoOptions,
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/GuideLogoOptions";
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

const PATH = routes.guideLogoOptions;

export const metadata: Metadata = pageMetadata(
  pageMeta,
  PATH,
  "/assets/img/og/identite-de-marque.jpg",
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
            "2026-12-07T09:00:00+01:00",
            "2026-12-07T09:00:00+01:00",
          ),
          // La réponse « En bref » est visible en haut de page : elle entre en tête du FAQPage.
          faqNode(PATH, [aeo, ...faqItems]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Logo : plateforme, freelance ou studio", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GuideLogoOptions />
      </main>

      <FloatingCta
        sujet="Guide · Origine du logo"
        titre="Un logo, ou une marque utilisable"
        texte="Plateforme, freelance ou studio : la vraie différence se voit dans les fichiers et les droits qui restent entre vos mains."
        libelle="Faire le point sur mon logo"
        projet="identite"
      />
    </PageShell>
  );
}
