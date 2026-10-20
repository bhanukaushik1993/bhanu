import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import type { Article } from "./article";

export type { Article } from "./article";
export { formatDate } from "./article";

import { insightsConfig } from "@/content/site";

/** Article types Bhanu plans to publish (2026-10-20 brief). */
export const categories = [
  "Case studies",
  "Performance marketing",
  "SEO & search",
  "AI tools & reviews",
  "Analytics & measurement",
  "Leadership & experience",
  "What's new",
] as const;



const DIR = path.join(process.cwd(), "content/insights");

/** Drafts render only in preview builds: SHOW_DRAFTS=1 npm run build */
export const showDrafts = process.env.SHOW_DRAFTS === "1";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function parse(file: string): Article {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const toc: Article["toc"] = [];
  const md = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text);
        if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${text}</h${depth}>`;
      },
    },
  });
  const html = md.parse(content, { async: false }) as string;
  const words = content.split(/\s+/).filter(Boolean).length;
  const published = data.publishedAt ? new Date(data.publishedAt).toISOString().slice(0, 10) : null;
  const updated = data.updatedAt ? new Date(data.updatedAt).toISOString().slice(0, 10) : null;
  const title = String(data.title);
  const dek = String(data.dek ?? "");
  const seoTitle = data.seoTitle ? String(data.seoTitle) : title;
  const metaDescription = data.metaDescription ? String(data.metaDescription) : dek;
  // Gentle nudges at build time for live articles; they never stop the build.
  const live = data.status === "published";
  if (live && seoTitle.length > 60) console.warn(`[insights] ${file}: SEO title is ${seoTitle.length} characters (aim for 60 or fewer)`);
  if (live && metaDescription.length > 160) console.warn(`[insights] ${file}: meta description is ${metaDescription.length} characters (aim for 160 or fewer)`);
  if (live && data.featuredImage && !data.featuredImageAlt) console.warn(`[insights] ${file}: featured image has no alt text`);
  return {
    slug: data.slug ? String(data.slug) : file.replace(/\.mdx?$/, ""),
    title,
    dek,
    seoTitle,
    metaDescription,
    image: data.featuredImage
      ? { src: String(data.featuredImage), alt: String(data.featuredImageAlt ?? "") }
      : undefined,
    canonicalUrl: data.canonicalUrl ? String(data.canonicalUrl) : undefined,
    noindex: data.noindex === true,
    updatedAt: updated,
    category: String(data.category ?? "Case studies"),
    tags: (data.tags as string[]) ?? [],
    status: data.status === "sample" ? "sample" : data.status === "published" && published ? "published" : "draft",
    videoUrl: data.videoUrl ? String(data.videoUrl) : undefined,
    publishedAt: published,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html,
    toc,
  };
}

let cache: Article[] | null = null;

export function allArticles(): Article[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"))
      .map(parse)
      .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  }
  return cache;
}

export const publishedArticles = () => allArticles().filter((a) => a.status === "published");
export const sampleArticles = () => (insightsConfig.showSamples ? allArticles().filter((a) => a.status === "sample") : []);
export const visibleArticles = () =>
  showDrafts ? allArticles() : [...publishedArticles(), ...sampleArticles()];
export const draftArticles = () => allArticles().filter((a) => a.status === "draft");
export const getArticle = (slug: string) => visibleArticles().find((a) => a.slug === slug);

export function relatedArticles(a: Article, n = 3) {
  return visibleArticles()
    .filter((b) => b.slug !== a.slug)
    .map((b) => ({ b, score: (b.category === a.category ? 2 : 0) + b.tags.filter((t) => a.tags.includes(t)).length }))
    .sort((x, y) => y.score - x.score)
    .slice(0, n)
    .map((x) => x.b);
}

