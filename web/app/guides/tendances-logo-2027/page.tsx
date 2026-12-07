import type { Metadata } from "next";
import {
  GuideTendancesLogo2027,
  aeo,
  faqItems,
  pageMeta,
} from "@/components/pages/GuideTendancesLogo2027";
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

const PATH = routes.guideTendancesLogo2027;

export const metadata: Metadata = pageMetadata(
  pageMeta,
  PATH,
  "/assets/img/og/tendances-logo-2027.jpg",
);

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
            "2026-12-07T09:00:00+01:00",
            "2026-12-07T09:00:00+01:00",
          ),
          // La réponse « En bref » est visible en haut de page : elle entre en tête du FAQPage.
          faqNode(PATH, [aeo, ...faqItems]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Tendance logo 2027", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GuideTendancesLogo2027 />
      </main>

      <FloatingCta
        sujet="Guide · Tendance logo 2027"
        titre="Un logo qui tient dans le temps"
        texte="Six directions, six refontes décryptées. Reste à savoir laquelle sert votre marque, et avec quel budget."
        libelle="Parler de mon logo"
        projet="identite"
      />
    </PageShell>
  );
}
