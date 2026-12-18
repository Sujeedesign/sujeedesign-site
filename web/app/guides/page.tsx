import type { Metadata } from "next";
import { GuidesHub, pageMeta } from "@/components/pages/GuidesHub";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/routes";
import {
  breadcrumbNode,
  itemListNode,
  pageGraph,
  webPageNode,
} from "@/lib/structured-data";

const PATH = routes.guides;

export const metadata: Metadata = pageMetadata(pageMeta, PATH);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, pageMeta.title, pageMeta.description),
          itemListNode(PATH, "Guides du studio", [
            { name: "Prix d'un logo professionnel en 2026", path: routes.guidePrixLogo },
            { name: "Tarif d'un graphiste freelance en 2026", path: routes.guideTarifGraphiste },
            { name: "Prix d'un site vitrine en 2026", path: routes.guidePrixSite },
            { name: "Combien coûte une refonte de site ?", path: routes.guidePrixRefonte },
            { name: "Agence ou freelance, comment choisir", path: routes.guideAgenceFreelance },
            { name: "Logo : plateforme, freelance ou studio", path: routes.guideLogoOptions },
            { name: "Tendances web design 2027", path: routes.guideTendances2027 },
            { name: "Quelle IA choisir", path: routes.guideQuelleIA },
            { name: "Comment fonctionne une IA", path: routes.guideCommentFonctionneIA },
            { name: "Une IA, un agent", path: routes.guideAgentIA },
            { name: "Quelle IA pour mon entreprise", path: routes.guideIAPourEntreprise },
            { name: "Utiliser ChatGPT, Claude, Gemini", path: routes.guideUtiliserIA },
            { name: "Glossaire de l'IA", path: routes.guideGlossaireIA },
            { name: "Réussir l'examen VTC 2027", path: routes.vtc },
          ]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Guides", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GuidesHub />
      </main>
    </PageShell>
  );
}
