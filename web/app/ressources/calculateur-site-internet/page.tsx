import type { Metadata } from "next";
import {
  CalculateurSiteInternet,
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/CalculateurSiteInternet";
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

const PATH = routes.calculateurSiteInternet;

export const metadata: Metadata = pageMetadata(
  pageMeta,
  PATH,
  "/assets/img/og/og-calculateur-site-internet.jpg",
);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          webApplicationNode(PATH, "Calculateur de prix d'un site internet", pageMeta.description),
          faqNode(PATH, [aeo, ...faqItems]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Prix d'un site par type", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <CalculateurSiteInternet />
      </main>

      <FloatingCta
        sujet="Ressource · Prix d'un site"
        titre="Le bon type de site, au bon budget"
        texte="Le calculateur situe le prix de départ. Le devis, lui, tient compte de vos contenus, de vos fonctionnalités et de votre calendrier."
        libelle="Parler de mon site"
        projet="site"
      />
    </PageShell>
  );
}
