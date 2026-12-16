import type { Metadata } from "next";
import {
  GuidePrixRefonte,
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/GuidePrixRefonte";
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

const PATH = routes.guidePrixRefonte;

export const metadata: Metadata = pageMetadata(pageMeta, PATH, "/assets/img/og/site-ecommerce.jpg");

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
            "2026-12-16T09:00:00+01:00",
            "2026-12-16T09:00:00+01:00",
          ),
          // La réponse « En bref » est visible en haut de page : elle entre en tête du FAQPage.
          faqNode(PATH, [aeo, ...faqItems]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Prix d'une refonte de site", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GuidePrixRefonte />
      </main>

      <FloatingCta
        sujet="Guide · Prix d'une refonte"
        titre="Une refonte qui garde le trafic"
        texte="Audit, migration, redirections : on regarde ce qui mérite d'être gardé avant de remplacer le reste."
        libelle="Parler de ma refonte"
        projet="site"
      />
    </PageShell>
  );
}
