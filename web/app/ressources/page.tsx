import type { Metadata } from "next";
import { RessourcesHub, pageAeo, pageMeta } from "@/components/pages/RessourcesHub";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/routes";
import {
  breadcrumbNode,
  faqNode,
  itemListNode,
  pageGraph,
  webPageNode,
} from "@/lib/structured-data";

const PATH = routes.ressources;

export const metadata: Metadata = pageMetadata(pageMeta, PATH);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          itemListNode(PATH, "Outils et guides de prix du studio", [
            { name: "Calculateur de budget identité visuelle", path: routes.calculateurBudgetIdentite },
            { name: "Calculateur de budget site web", path: routes.calculateurBudgetSite },
            { name: "Calculateur de prix d'un site par type", path: routes.calculateurSiteInternet },
            { name: "Prix d'un logo professionnel en 2026", path: routes.guidePrixLogo },
            { name: "Prix d'un site vitrine en 2026", path: routes.guidePrixSite },
            { name: "Tester son logo", path: routes.testerSonLogo },
            { name: "Générateur de brief identité", path: routes.generateurBriefIdentite },
            { name: "Modèle de cahier des charges de site", path: routes.modeleCahierDesCharges },
            { name: "Générateur de charte graphique", path: routes.generateurCharte },
          ]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: PATH },
          ]),
          faqNode(PATH, [pageAeo]),
        ])}
      />
      <main id="main">
        <RessourcesHub />
      </main>
    </PageShell>
  );
}
