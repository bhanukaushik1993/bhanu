import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  formatDate,
  getArticle,
  relatedArticles,
  showDrafts,
  visibleArticles,
} from "@/lib/insights";
import { site } from "@/content/site";
import { Arrow } from "@/components/ui/Arrow";
import { InsightCard } from "@/components/ui/InsightCard";
import { Logo } from "@/components/layout/Logo";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { isStaticExport } from "@/lib/build";

export const dynamicParams = false;

export function generateStaticParams() {
  const list = visibleArticles().map((a) => ({ slug: a.slug }));
  // A static export needs at least one path; the placeholder renders the 404 page.
  return list.length || !isStaticExport
    ? list
    : [{ slug: "none" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return { robots: { index: false } };
  const images = [a.image?.src ?? "/brand/og-image.png"];
  return {
    title: { absolute: `${a.seoTitle} | ${site.shortName}` },
    description: a.metaDescription,
    alternates: { canonical: a.canonicalUrl ?? `/insights/${a.slug}` },
    robots:
      a.status !== "published" || a.noindex
        ? { index: false, follow: false }
        : undefined,
    openGraph: {
      type: "article",
      title: a.seoTitle,
      description: a.metaDescription,
      url: `/insights/${a.slug}`,
      publishedTime: a.publishedAt ?? undefined,
      modifiedTime: a.updatedAt ?? a.publishedAt ?? undefined,
      section: a.category,
      tags: a.tags,
      authors: [site.name],
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: a.seoTitle,
      description: a.metaDescription,
      images,
    },
  };
}

export default async function ArticlePage({
  params,
}: PageProps<"/insights/[slug]">) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const url = `${site.url}/insights/${a.slug}`;
  const related = relatedArticles(a);
  const share = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(a.title)}`,
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(a.title)}&body=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <>
      {a.status === "published" && (
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: a.seoTitle,
              description: a.metaDescription,
              image: `${site.url}${a.image?.src ?? "/brand/og-image.png"}`,
              datePublished: a.publishedAt,
              dateModified: a.updatedAt ?? a.publishedAt,
              articleSection: a.category,
              keywords: a.tags.join(", "),
              author: {
                "@id": `${site.url}/#person`,
                "@type": "Person",
                name: site.name,
              },
              mainEntityOfPage: url,
            },
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: a.title, path: `/insights/${a.slug}` },
            ]),
          ]}
        />
      )}
      <div className="bg-white text-ink">
        <section className="pb-10 pt-32 md:pb-14 md:pt-40">
          <div className="container-site">
            <div className="mx-auto max-w-[44rem]">
              <Link
                href="/insights"
                className="link-underline inline-flex items-center gap-2 text-sm text-mute-light hover:text-ink"
              >
                <Arrow direction="left" className="size-3.5" /> All insights
              </Link>
              {a.status === "sample" && (
                <p className="mt-8 block w-fit rounded-full bg-lime px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                  Sample article · shows the page layout, not real content
                </p>
              )}
              {a.status === "draft" && showDrafts && (
                <p className="mt-8 block w-fit rounded-full bg-lime px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                  Draft preview · not public
                </p>
              )}
              <p className="eyebrow mt-8 flex flex-wrap gap-x-4 text-mute-light">
                <span className="text-cobalt-deep">{a.category}</span>
                {a.publishedAt && (
                  <time dateTime={a.publishedAt}>
                    {formatDate(a.publishedAt)}
                  </time>
                )}
                <span>{a.readingMinutes} min read</span>
              </p>
              <h1 className="mt-5 font-display text-[clamp(2rem,1.35rem+2.4vw,3.4rem)] leading-[1.08]">
                {a.title}
              </h1>
              <p className="mt-5 text-[1.25rem] leading-relaxed text-mute-light">
                {a.dek}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-y border-line-light py-5 text-sm">
                <span
                  aria-hidden
                  className="grid size-10 place-items-center rounded-full bg-ink text-paper"
                >
                  <Logo variant="mark" className="h-6 w-auto" />
                </span>
                <span>
                  <span className="block font-semibold">{site.name}</span>
                  <span className="text-mute-light">
                    Marketing leader · {site.domain}
                  </span>
                </span>
                <ul className="ml-auto flex items-center gap-4 font-medium">
                  {a.videoUrl && (
                    <li>
                      <a
                        href={a.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-semibold text-paper hover:bg-cobalt"
                      >
                        Watch the video
                        <span className="sr-only"> (opens YouTube in a new tab)</span>
                        <Arrow direction="up-right" className="size-3.5" />
                      </a>
                    </li>
                  )}
                  <li className="text-mute-light">Share</li>
                  {share.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline"
                      >
                        {s.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {a.image && (
          <div className="container-site pb-12 md:pb-16">
            <figure className="relative mx-auto aspect-[16/9] max-w-[60rem] overflow-hidden bg-paper-2">
              <Image
                src={a.image.src}
                alt={a.image.alt}
                fill
                priority
                sizes="(min-width: 1040px) 960px, 100vw"
                className="object-cover"
              />
            </figure>
          </div>
        )}

        <section className="pb-20 md:pb-28">
          <div className="container-site xl:grid xl:grid-cols-[1fr_44rem_1fr] xl:gap-12">
            {a.toc.length > 2 && (
              <>
                <details className="mx-auto mb-10 max-w-[44rem] border-b border-line-light pb-4 xl:hidden">
                  <summary className="cursor-pointer text-sm font-semibold">
                    On this page
                  </summary>
                  <ol className="mt-3 space-y-2 text-sm">
                    {a.toc.map((t) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="link-underline">
                          {t.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
                <nav
                  aria-label="On this page"
                  className="hidden justify-self-end xl:block"
                >
                  <div className="sticky top-28 w-56">
                    <p className="eyebrow text-mute-light">On this page</p>
                    <ol className="mt-4 space-y-2.5 border-l border-line-light text-sm">
                      {a.toc.map((t) => (
                        <li key={t.id}>
                          <a
                            href={`#${t.id}`}
                            className="-ml-px block border-l border-transparent pl-4 text-mute-light hover:border-ink hover:text-ink"
                          >
                            {t.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                </nav>
              </>
            )}
            <article
              className="prose-article mx-auto xl:col-start-2 xl:mx-0"
              dangerouslySetInnerHTML={{ __html: a.html }}
            />
          </div>
        </section>
      </div>

      {related.length > 0 && (
        <section
          className="border-t border-line-light bg-[#f7f7f5] py-20 md:py-28"
          aria-labelledby="related-title"
        >
          <div className="container-site">
            <h2 id="related-title" className="font-display text-h3">
              Keep reading
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {related.map((r) => (
                <InsightCard key={r.slug} a={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
