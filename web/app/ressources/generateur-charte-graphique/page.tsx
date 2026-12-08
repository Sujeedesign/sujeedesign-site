import type { Metadata } from "next";
import { GenerateurCharte, aeo, faqItems, pageMeta } from "@/components/pages/GenerateurCharte";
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

const PATH = routes.generateurCharte;

export const metadata: Metadata = pageMetadata(pageMeta, PATH);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          {
            ...webApplicationNode(PATH, pageMeta.title, pageMeta.description, "DesignApplication"),
            featureList: [
              "Palette de dix tons par couleur de marque, avec neutres et accent",
              "Relevé des couleurs d'un logo importé, dans le navigateur",
              "Trois paires typographiques avec aperçu réel",
              "Contrastes mesurés selon le WCAG 2.2",
              "Export de la planche en PNG, des jetons en CSS et en JSON",
            ],
          },
          faqNode(PATH, [aeo, ...faqItems]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Générateur de charte", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GenerateurCharte />
      </main>

      <FloatingCta
        sujet="Ressource · Charte graphique"
        titre="Une charte, pas une palette"
        texte="Les couleurs et les polices se décident vite. Le logotype, les grilles et les déclinaisons demandent un travail d'ensemble : on peut le cadrer ensemble."
        libelle="Parler de ma charte"
        projet="identite"
      />
    </PageShell>
  );
}
