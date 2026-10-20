import type { MetadataRoute } from "next";
import { site, showWork } from "@/content/site";
import { visibleCaseStudies } from "@/content/case-studies";
import { publishedArticles } from "@/lib/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", ...(showWork ? ["/work"] : []), "/insights", "/tools", "/contact", "/site-map"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const work = (showWork ? visibleCaseStudies : []).map((c) => ({ url: `${site.url}/work/${c.slug}`, priority: 0.6 }));
  const posts = publishedArticles().map((a) => ({
    url: `${site.url}/insights/${a.slug}`,
    lastModified: a.publishedAt ?? undefined,
    priority: 0.6,
  }));
  return [...pages, ...work, ...posts];
}
