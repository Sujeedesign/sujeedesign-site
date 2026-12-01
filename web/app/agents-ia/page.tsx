import type { Metadata } from "next";
import { AgentsIa, AEO, FAQ_ENTRIES, pageMeta } from "@/components/pages/AgentsIa";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { pageMetadata } from "@/lib/page-metadata";
import { getPageContent } from "@/lib/content/live";
import { routes } from "@/lib/routes";
import { breadcrumbNode, faqNode, pageGraph, serviceNode, webPageNode } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(pageMeta, routes.agentsIa, "/assets/img/og/agents-ia.jpg");

export const revalidate = 3600;

export default async function Page() {
  const doc = await getPageContent("agents-ia");
  return (
    <PageShell current={routes.agentsIa}>
      <JsonLd
        data={pageGraph([
          webPageNode(routes.agentsIa, pageMeta.title, pageMeta.description),
          serviceNode("agents-ia", pageMeta.description),
          // Le bloc « En bref » et l'accordéon FAQ sont visibles sur la page :
          // le FAQPage publie exactement ce texte, dans cet ordre.
          faqNode(routes.agentsIa, [AEO, ...FAQ_ENTRIES]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Agents IA", path: routes.agentsIa },
          ]),
        ])}
      />
      <main id="main">
        <AgentsIa doc={doc} />
      </main>
    </PageShell>
  );
}
