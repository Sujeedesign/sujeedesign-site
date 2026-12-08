import type { Metadata } from "next";
import { QuelleIA, faqItems, pageMeta } from "@/components/pages/QuelleIA";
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

const PATH = routes.guideQuelleIA;
const DATE = "2026-12-08";

export const metadata: Metadata = pageMetadata(pageMeta, PATH);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          articleNode(
            PATH,
            "Quelle IA choisir, et pour quoi faire",
            pageMeta.description,
            DATE,
          ),
          faqNode(PATH, faqItems),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Guides", path: routes.guides },
            { name: "Quelle IA choisir", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <QuelleIA />
      </main>
    </PageShell>
  );
}
