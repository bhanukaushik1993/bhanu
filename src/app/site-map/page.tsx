import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { visibleArticles } from "@/lib/insights";
import { PageHero } from "@/components/ui/PageHero";
import { Arrow } from "@/components/ui/Arrow";

export const metadata: Metadata = {
  title: "Sitemap",
  description: `Every page on ${site.domain} in one place.`,
  alternates: { canonical: "/site-map" },
};

const pages = [
  { href: "/", label: "Home", note: "Who I am and how I help teams grow" },
  { href: "/about", label: "About", note: "My story, career and how I work" },
  { href: "/insights", label: "Insights", note: "Articles on marketing, SEO, analytics and AI" },
  { href: "/tools", label: "Tools & experiments", note: "Things I've built and tried" },
  { href: "/contact", label: "Contact", note: "Connect with me" },
];

export default function SiteMapPage() {
  const articles = visibleArticles();
  return (
    <>
      <PageHero
        label="Sitemap"
        title={
          <>
            Everything, <em className="text-lime">in one place</em>.
          </>
        }
        intro="A quick way to find any page on the site."
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="eyebrow border-b border-ink pb-3">Pages</h2>
            <ul>
              {pages.map((p) => (
                <li key={p.href} className="border-b border-line-light">
                  <Link href={p.href} className="group flex items-center justify-between gap-6 py-5">
                    <span>
                      <span className="block font-display text-h3 leading-tight">{p.label}</span>
                      <span className="mt-1 block text-mute-light">{p.note}</span>
                    </span>
                    <Arrow className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow border-b border-ink pb-3">Insights</h2>
            {articles.length ? (
              <ul>
                {articles.map((a) => (
                  <li key={a.slug} className="border-b border-line-light">
                    <Link href={`/insights/${a.slug}`} className="link-underline block py-4 text-lg">
                      {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-5 text-mute-light">The first articles are on their way.</p>
            )}
            <p className="mt-10 text-sm text-mute-light">
              For search engines:{" "}
              <a href="/sitemap.xml" className="link-underline text-ink">
                sitemap.xml
              </a>{" "}
              ·{" "}
              <a href="/rss.xml" className="link-underline text-ink">
                RSS feed
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
