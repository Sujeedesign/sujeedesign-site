import type { Metadata, Viewport } from "next";
import { BodyClass, bodyClassScript } from "@/components/site/body-class";
import { Analytics } from "@/components/site/analytics";
import { SiteScripts } from "@/components/site/scripts";
import EditorRuntime from "@/components/editor/EditorRuntime";
import AdminBar from "@/components/editor/AdminBar";
import { RevealOnRoute } from "@/components/site/RevealOnRoute";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SiteMotion } from "@/components/motion/site-motion";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { GOOGLE_SITE_VERIFICATION } from "@/lib/analytics";
import { assetHref } from "@/lib/asset-version";

export const metadata: Metadata = {
  metadataBase: new URL("https://sujeedesign.com"),
  title: {
    default: "Sujee Design — Studio de design, Cergy et Paris",
    template: "%s — Sujee Design",
  },
  description:
    "Studio de design indépendant entre Cergy et Paris. Identité, direction artistique, sites web et outils IA, du premier croquis à la mise en ligne.",
  applicationName: "Sujee Design",
  authors: [{ name: "Sujeepan Sabesan", url: "https://sujeedesign.com/a-propos" }],
  creator: "Sujeepan Sabesan",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Sujee Design",
    locale: "fr_FR",
    url: "/",
    title: "Sujee Design — Studio de design, Cergy et Paris",
    description:
      "Identité, direction artistique, sites et outils IA. Un seul interlocuteur, de la première esquisse à la mise en ligne.",
    images: [
      {
        url: "/assets/img/og/studio.jpg",
        width: 1200,
        height: 630,
        alt: "Sujee Design, studio de design à Cergy et Paris",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujee Design — Studio de design, Cergy et Paris",
    description: "Identité, direction artistique, sites et outils IA, entre Cergy et Paris.",
    images: ["/assets/img/og/studio.jpg"],
  },
  icons: {
    icon: [
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: {
    ...(GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : {}),
    other: {
      "p:domain_verify": "134fc14856563bee5da081324481b04a",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#F2F2F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        {/* Polices auto-hébergées : plus de requête vers fonts.googleapis.com
            (une feuille bloquante et deux connexions en moins au premier rendu). */}
        <link
          rel="preload"
          href="/assets/fonts/bricolage-grotesque-200-800-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Feuilles concaténées au build (scripts/build-css.mjs) : une seule
            requête bloquante au lieu de six, cascade identique à l'ordre
            d'origine fonts -> site -> light -> ds -> anim -> article.
            `?v=<hash>` : les noms ne sont pas versionnés, le paramètre évite qu'un
            cache long serve une feuille périmée après déploiement. */}
        <link rel="stylesheet" href={assetHref("app.css")} />
        {/* Flux RSS des visuels : autodécouverte pour les connecteurs Pinterest. */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Sujeedesign — visuels"
          href="/pinterest.xml"
        />
      </head>
      <body id="top" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: bodyClassScript }} />
        <BodyClass />
        <AdminBar />
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
        <SiteMotion />
        <EditorRuntime />
        <RevealOnRoute />
        <SiteScripts />
        <Analytics />
      </body>
    </html>
  );
}
