import type { Metadata } from "next";
import { QuelleIA, aeo, faqItems, pageMeta } from "@/components/pages/QuelleIA";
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
const DATE = "2026-12-15";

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
          // Le bloc « En bref » est visible en haut de page : il ouvre le FAQPage.
          faqNode(PATH, [aeo, ...faqItems]),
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
