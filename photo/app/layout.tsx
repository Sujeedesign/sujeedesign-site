import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://photography.sujeedesign.com"),
  title: "Sujee Design — Photographie",
  description:
    "Portraits, architecture, paysage, nuit. Le travail photographique de Sujee Design, à Paris.",
  alternates: { canonical: "/", languages: { fr: "/", en: "/" } },
  openGraph: {
    title: "Sujee Design — Photographie",
    description: "Portraits, architecture, paysage, nuit.",
    url: "https://photography.sujeedesign.com",
    siteName: "Sujee Design",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
