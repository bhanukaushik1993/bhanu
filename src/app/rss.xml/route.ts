import { site } from "@/content/site";
import { publishedArticles } from "@/lib/insights";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = publishedArticles()
    .map(
      (a) => `<item>
  <title>${esc(a.title)}</title>
  <link>${site.url}/insights/${a.slug}</link>
  <guid>${site.url}/insights/${a.slug}</guid>
  <description>${esc(a.dek)}</description>
  ${a.publishedAt ? `<pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>` : ""}
</item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${esc(site.domain)} | Insights</title>
  <link>${site.url}/insights</link>
  <description>${esc(site.description)}</description>
  <language>en-gb</language>
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
