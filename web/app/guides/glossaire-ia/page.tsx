import type { Metadata } from "next";
import { GlossaireIA, faqItems, pageMeta } from "@/components/pages/GlossaireIA";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/routes";
import {
  articleNode,
  breadcrumbNode,
  faqNode,
  pageGraph,
  webPageNode,
} from "@/lib/structured-data";

const PATH = routes.guideGlossaireIA;
const DATE = "2026-12-08";

export const metadata: Metadata = pageMetadata(pageMeta, PATH);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          articleNode(PATH, "Glossaire de l'IA en 40 termes", pageMeta.description, DATE),
          faqNode(PATH, faqItems),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Guides", path: routes.guides },
            { name: "Glossaire de l'IA", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GlossaireIA />
      </main>
    </PageShell>
  );
}
