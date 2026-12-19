import { credentials, visibleCareer } from "@/content/career";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Career, told oldest to newest. On large screens with motion allowed, the
 * section pins and the cards slide sideways as you scroll (CSS scroll-driven
 * animation, see .hscroll in globals.css). Everywhere else it is a plain list.
 */
export function CareerTimeline() {
  const story = [...visibleCareer].reverse();
  return (
    <section
      id="career"
      className="hscroll on-dark scroll-mt-16 bg-ink text-paper"
      aria-labelledby="career-title"
    >
      <div className="hscroll-sticky">
        <div className="container-site hscroll-head">
          <SectionLabel index="02" tone="dark" className="reveal">
            Career
          </SectionLabel>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <h2 id="career-title" className="reveal max-w-2xl font-display text-h2">
              Five organisations, one <em className="text-lime">through-line</em>.
            </h2>
            <p className="reveal max-w-sm text-mute-dark">
              From engineering, to digital growth, to leading marketing teams
              and the measurement behind them.
            </p>
          </div>
        </div>

        <div className="hscroll-viewport">
          <ol className="hscroll-track">
            {story.map((c, i) => {
              const current = i === story.length - 1;
              return (
                <li key={c.organisation} className="hscroll-card">
                  <div className="flex items-center gap-3" aria-hidden>
                    <span
                      className={`size-[15px] shrink-0 rounded-full border-2 ${
                        current ? "border-lime bg-lime" : "border-paper/40 bg-ink"
                      }`}
                    />
                    <span className="h-px flex-1 bg-line-dark" />
                  </div>
                  <p className="eyebrow mt-6 text-mute-dark">
                    <time>{c.earlierRoles?.at(-1)?.start ?? c.start}</time> to{" "}
                    <time>{c.end}</time>
                  </p>
                  <h3 className="mt-3 font-display text-h3">{c.organisation}</h3>
                  <p className="mt-2 font-semibold text-lime">{c.role}</p>
                  {c.earlierRoles?.map((r) => (
                    <p key={r.role} className="mt-1 text-sm text-mute-dark">
                      Before that: {r.role}
                    </p>
                  ))}
                  <p className="mt-4 text-paper/80">{c.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                    {c.focus.map((f) => (
                      <li
                        key={f}
                        className="rounded-full border border-paper/20 px-3 py-1 text-paper/80"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
            <li className="hscroll-card hscroll-card--end">
              <p className="eyebrow text-lime">Learning, always</p>
              <ul className="mt-6 space-y-4">
                {credentials.map((c) => (
                  <li
                    key={c.title}
                    className="border-b border-line-dark pb-4 last:border-0"
                  >
                    <p className="font-semibold">{c.title}</p>
                    <p className="mt-1 text-sm text-mute-dark">
                      {c.issuer} · {c.year}
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
