import type { Metadata } from "next";
import {
  CalculateurBudgetSite,
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/CalculateurBudgetSite";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { FloatingCta } from "@/components/site/FloatingCta";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/routes";
import {
  breadcrumbNode,
  faqNode,
  pageGraph,
  webApplicationNode,
  webPageNode,
} from "@/lib/structured-data";

const PATH = routes.calculateurBudgetSite;

export const metadata: Metadata = pageMetadata(
  pageMeta,
  PATH,
  "/assets/img/og/og-calculateur-budget-site-web.jpg",
);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          webApplicationNode(PATH, "Calculateur de budget site web", pageMeta.description),
          faqNode(PATH, [aeo, ...faqItems]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Calculateur de budget site", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <CalculateurBudgetSite />
      </main>

      <FloatingCta
        sujet="Ressource · Budget site"
        titre="Votre budget site, au réel"
        texte="Le calculateur donne un ordre de grandeur. Un devis, lui, tient compte de vos contenus, de vos fonctionnalités et de votre calendrier."
        libelle="Parler de mon site"
        projet="site"
      />
    </PageShell>
  );
}
