import {
  draftArticles,
  publishedArticles,
  sampleArticles,
} from "@/lib/insights";
import { insightsConfig } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { InsightCard, UpcomingRow } from "@/components/ui/InsightCard";
import { Button } from "@/components/ui/Button";

export function InsightsTeaser() {
  const published = [...publishedArticles(), ...sampleArticles()].slice(0, 3);
  const upcoming = insightsConfig.showUpcomingTitles
    ? draftArticles().slice(0, 5)
    : [];
  if (!published.length && !upcoming.length) return null;

  return (
    <section
      className="bg-paper py-24 md:py-36"
      aria-labelledby="insights-title"
    >
      <div className="container-site">
        <div className="grid gap-8 md:grid-cols-12">
          <SectionLabel index="06" className="reveal md:col-span-3">
            Insights
          </SectionLabel>
          <div className="md:col-span-8 md:col-start-5">
            <h2 id="insights-title" className="reveal font-display text-h2">
              Ideas and evidence from <em>the work</em>.
            </h2>
            <p className="reveal mt-6 max-w-2xl text-lede text-mute-light">
              Case studies, performance marketing and SEO insights, AI tool
              reviews, and what I&apos;m learning from leading marketing teams.
            </p>
          </div>
        </div>

        {published.length > 0 && (
          <div
            className={`mt-16 grid gap-10 ${published.length > 1 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
          >
            {published.map((a) => (
              <div key={a.slug} className="reveal">
                <InsightCard a={a} />
              </div>
            ))}
          </div>
        )}

        {upcoming.length > 0 && (
          <>
            <p className="eyebrow reveal mt-16 border-b border-ink pb-3">
              Currently writing
            </p>
            <ul>
              {upcoming.map((a, i) => (
                <UpcomingRow key={a.slug} a={a} index={i + 1} />
              ))}
            </ul>
          </>
        )}

        <div className="reveal mt-12 flex flex-wrap gap-3">
          <Button href="/insights" variant="ghost-light">
            Read my insights
          </Button>
        </div>
      </div>
    </section>
  );
}
