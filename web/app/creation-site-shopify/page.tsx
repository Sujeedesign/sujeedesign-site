import type { Metadata } from "next";
import { LandingOffer } from "@/components/pages/LandingOffer";
import { JsonLd } from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { ContactCtaTracking } from "@/components/site/ContactCtaTracking";
import { FloatingCta } from "@/components/site/FloatingCta";
import { landingShopify as data } from "@/lib/content/landings";
import { pageMetadata } from "@/lib/page-metadata";
import { routes } from "@/lib/routes";
import {
  breadcrumbNode,
  faqNode,
  pageGraph,
  serviceOffersNode,
  webPageNode,
} from "@/lib/structured-data";

const PATH = data.path;

export const metadata: Metadata = pageMetadata(
  data.meta,
  PATH,
  "/assets/img/og/site-ecommerce.jpg",
);

export default function Page() {
  return (
    <PageShell current={PATH}>
      <JsonLd
        data={pageGraph([
          webPageNode(PATH, data.meta.title, data.meta.description),
          serviceOffersNode(PATH, {
            name: data.service.name,
            serviceType: data.service.serviceType,
            description: data.service.description,
            offers: data.grid.tiers.map((tier) => ({
              name: tier.name,
              price: tier.priceValue,
              description: tier.forWho,
            })),
          }),
          // La réponse « En bref » ouvre le FAQPage : elle est visible en haut de page.
          faqNode(PATH, [data.aeo, ...data.faq]),
          breadcrumbNode([
            { name: "Accueil", path: routes.home },
            { name: "Prestations", path: routes.services },
            { name: "Site Shopify", path: PATH },
          ]),
        ])}
      />
      <main id="main">
        <LandingOffer data={data} />
      </main>
      <ContactCtaTracking page={PATH} />

      <FloatingCta
        sujet={data.cta.subject}
        titre={data.cta.title}
        texte={data.cta.text}
        libelle={data.cta.label}
        projet={data.cta.projet}
      />
    </PageShell>
  );
}
