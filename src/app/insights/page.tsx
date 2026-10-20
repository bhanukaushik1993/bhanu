import type { Metadata } from "next";
import { categories, draftArticles, visibleArticles } from "@/lib/insights";
import { insightsConfig, site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { ArticleBrowser } from "@/components/insights/ArticleBrowser";
import { UpcomingRow } from "@/components/ui/InsightCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Case studies, performance marketing and SEO insights, AI tool reviews and lessons from leading marketing teams, by Bhanu Pratap Kaushik.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const articles = visibleArticles().map(({ html, toc, ...rest }) => rest);
  const upcoming = insightsConfig.showUpcomingTitles ? draftArticles() : [];

  return (
    <>
      <PageHero
        label="Insights"
        title={
          <>
            Ideas and evidence from <em className="text-lime">the work</em>.
          </>
        }
        intro="Things I've learned the hard way, written down so you don't have to. Case studies, performance marketing and SEO, honest AI tool reviews, and what's new in the industry."
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          {articles.length > 0 ? (
            <ArticleBrowser articles={articles} categories={categories} />
          ) : (
            <div className="max-w-xl">
              <p className="eyebrow text-mute-light">
                First articles in progress
              </p>
              <p className="mt-6 font-display text-h3">
                Nothing here is padded or back-dated.
              </p>
            </div>
          )}

          {upcoming.length > 0 && (
            <div className="mt-24 grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="eyebrow text-mute-light">Coming up</p>
                <p className="mt-6 font-display text-h3">Currently writing</p>
                <div className="mt-8">
                  <Button href={site.social.linkedin} external variant="ink">
                    Follow on LinkedIn
                  </Button>
                </div>
              </div>
              <ul className="md:col-span-7 md:col-start-6">
                {upcoming.map((a, i) => (
                  <UpcomingRow key={a.slug} a={a} index={i + 1} />
                ))}
              </ul>
            </div>
          )}

          <div className="mt-24 border-t border-line-light pt-10">
            <p className="eyebrow text-mute-light">
              What you&apos;ll find here
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {categories.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-ink/20 px-4 py-2 text-sm font-medium"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
