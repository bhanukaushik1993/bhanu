/** Client-safe article types and helpers (no Node APIs). */
export type Article = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  tags: string[];
  /** "sample" = layout example, visible only while insightsConfig.showSamples is on; never indexed. */
  status: "draft" | "published" | "sample";
  /** Optional YouTube video the article was written from. */
  videoUrl?: string;
  /** SEO title for the browser tab and Google (falls back to title). Aim for under 60 characters. */
  seoTitle: string;
  /** Meta description for Google and social cards (falls back to dek). Aim for 120 to 160 characters. */
  metaDescription: string;
  /** Featured image, a path under /public such as /insights/my-article.webp (1600x900 works best). */
  image?: { src: string; alt: string };
  /** Only set when the article first appeared somewhere else (e.g. LinkedIn). */
  canonicalUrl?: string;
  /** Hide this one article from search engines. */
  noindex: boolean;
  updatedAt: string | null;
  publishedAt: string | null;
  readingMinutes: number;
  html: string;
  toc: { id: string; text: string }[];
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
