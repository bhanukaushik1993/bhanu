import { visiblePathways } from "@/content/pathways";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function WaysToWork({ index = "07" }: { index?: string }) {
  const leadership = visiblePathways.filter((p) => p.audience === "leadership");
  const business = visiblePathways.filter((p) => p.audience === "business");
  return (
    <section className="bg-paper-2 py-24 md:py-36" aria-labelledby="ways-title">
      <div className="container-site">
        <SectionLabel index={index} className="reveal">
          Ways to work together
        </SectionLabel>
        <h2
          id="ways-title"
          className="reveal mt-8 max-w-4xl font-display text-h2"
        >
          Let&apos;s <em>talk</em>.
        </h2>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {leadership.length > 0 && (
            <div className="reveal on-dark relative flex flex-col overflow-hidden bg-ink p-8 text-paper md:p-12 lg:col-span-5">
              <p className="eyebrow text-lime">
                If you&apos;re hiring a marketing leader
              </p>
              {leadership.map((p) => (
                <div key={p.id} className="mt-8">
                  <h3 className="font-display text-h3">{p.title}</h3>
                  <p className="mt-4 text-paper/80">{p.description}</p>
                </div>
              ))}
              <ul className="relative mt-8 flex flex-wrap gap-2 text-sm">
                {[
                  "Team leadership",
                  "Marketing measurement",
                  "Paid & organic growth",
                  "Executive reporting",
                  "AI adoption",
                ].map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-paper/20 px-3 py-1.5 text-paper/85"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <svg
                aria-hidden
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -bottom-16 -right-16 size-64 text-lime/20"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="98"
                  fill="none"
                  stroke="currentColor"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="64"
                  fill="none"
                  stroke="currentColor"
                />
                <circle cx="100" cy="100" r="30" fill="currentColor" />
              </svg>
              <div className="relative mt-auto pt-12">
                <Button href="/about#career">
                  Explore my leadership experience
                </Button>
              </div>
            </div>
          )}

          {business.length > 0 && (
            <div className="reveal flex flex-col bg-paper p-8 md:p-12 lg:col-span-7">
              <p className="eyebrow text-mute-light">
                If you run a business and want to grow it
              </p>
              <ul className="mt-6">
                {business.map((p, i) => (
                  <li
                    key={p.id}
                    className="group grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line-light py-6 last:border-0"
                  >
                    <span className="font-display text-2xl text-mute-light transition-colors group-hover:text-ink">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-mute-light">{p.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button href="/contact" connect variant="ink">
                  Discuss a growth challenge
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
