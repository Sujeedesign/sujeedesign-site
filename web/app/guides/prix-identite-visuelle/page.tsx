import type { Metadata } from "next";
import { GuideTarifs } from "@/components/pages/GuideTarifs";
import { CoverFigure } from "@/components/pages/CoverFigure";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { FloatingCta } from "@/components/site/FloatingCta";
import { guidePrixIdentite as data } from "@/lib/content/guides-tarifs";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/routes";
import {
  articleNode,
  breadcrumbNode,
  faqNode,
  pageGraph,
  serviceOffersNode,
  webPageNode,
} from "@/lib/structured-data";

const PATH = data.path;

export const metadata: Metadata = pageMetadata(data.meta, PATH, "/assets/img/og/studio.jpg");

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, data.meta.title, data.meta.description),
          articleNode(
            PATH,
            data.meta.title,
            data.meta.description,
            "2026-12-01T09:00:00+01:00",
            "2026-12-01T09:00:00+01:00",
          ),
          serviceOffersNode(PATH, {
            name: data.service.name,
            serviceType: data.service.serviceType,
            description: data.service.description,
            offers: data.service.offers,
          }),
          // La réponse « En bref » ouvre le FAQPage : elle est visible en haut de page.
          faqNode(PATH, [data.aeo, ...data.faq]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Ressources", path: routes.ressources },
            { name: "Prix d'une identité visuelle", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <GuideTarifs data={data} />
        <div className="wrap">
          <CoverFigure
            slug="identite-visuelle"
            alt="Planche de recherche d'identité visuelle : palette, typographies et déclinaisons de logo."
            caption="Une identité se juge sur ses règles autant que sur son signe : ce sont elles qui tiennent la cohérence dans le temps."
          />
        </div>
      </main>

      <FloatingCta
        sujet={data.cta.subject}
        titre={data.cta.title}
        texte={data.cta.text}
        libelle={data.cta.label}
        projet="identite"
      />
    </PageShell>
  );
}
