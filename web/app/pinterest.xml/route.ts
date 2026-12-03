import fs from "node:fs";
import path from "node:path";
import {
  FEED_DESCRIPTION,
  FEED_TITLE,
  PINTEREST_ITEMS,
  SITE_URL,
  type PinterestItem,
} from "@/lib/pinterest";

/** Largeur et hauteur des visuels produits par scripts/build-pinterest-assets.mjs. */
const IMAGE_WIDTH = 1000;
const IMAGE_HEIGHT = 1500;

/** Le flux est figé au build : aucune API, aucune lecture de base de données. */
export const dynamic = "force-static";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** RFC 822 (« Mon, 30 Nov 2026 10:00:00 +0100 »), sans dépendre du fuseau du serveur. */
function rfc822(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})([+-]\d{2}:\d{2})$/.exec(iso);
  if (!m) throw new Error(`Date non conforme: ${iso}`);
  const y = m[1]!, mo = m[2]!, d = m[3]!, h = m[4]!, mi = m[5]!, s = m[6]!, tz = m[7]!;
  const day = DAYS[new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d))).getUTCDay()];
  return `${day}, ${d} ${MONTHS[Number(mo) - 1]} ${y} ${h}:${mi}:${s} ${tz.replace(":", "")}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function itemXml(item: PinterestItem): string {
  const abs = path.join(process.cwd(), "public/assets/pinterest", item.file);
  const bytes = fs.statSync(abs).size;
  const imageUrl = `${SITE_URL}/assets/pinterest/${item.file}`;
  const link = `${SITE_URL}${item.path}`;
  const pubDate = rfc822(item.pubDate);

  return `    <item>
      <title>${escapeXml(item.title)}</title>
      <description>${escapeXml(item.description)}</description>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">sujeedesign.com/pinterest/${escapeXml(item.slug)}</guid>
      <pubDate>${pubDate}</pubDate>
      <media:content url="${escapeXml(imageUrl)}" type="image/jpeg" medium="image" width="${IMAGE_WIDTH}" height="${IMAGE_HEIGHT}">
        <media:title type="plain">${escapeXml(item.title)}</media:title>
        <media:description type="plain">${escapeXml(item.description)}</media:description>
      </media:content>
      <enclosure url="${escapeXml(imageUrl)}" length="${bytes}" type="image/jpeg" />
      <media:thumbnail url="${escapeXml(imageUrl)}" width="${IMAGE_WIDTH}" height="${IMAGE_HEIGHT}" />
    </item>`;
}

/**
 * Flux RSS 2.0 dédié à Pinterest.
 *
 * Pinterest n'ingère plus de RSS en natif : ce fichier alimente un connecteur
 * tiers (RSS.app, Zapier, Make) qui crée les Pins depuis les items.
 */
export function GET() {
  const items = PINTEREST_ITEMS.map(itemXml).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(FEED_TITLE)}</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(FEED_DESCRIPTION)}</description>
    <language>fr-FR</language>
    <lastBuildDate>${rfc822(PINTEREST_ITEMS[0]!.pubDate)}</lastBuildDate>
    <atom:link href="${SITE_URL}/pinterest.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
