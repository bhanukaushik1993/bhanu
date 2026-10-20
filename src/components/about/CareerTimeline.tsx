import { visibleCareer } from "@/content/career";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function CareerTimeline() {
  return (
    <section id="career" className="on-dark scroll-mt-16 bg-ink py-24 text-paper md:py-32" aria-labelledby="career-title">
      <div className="container-site grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <SectionLabel index="02" tone="dark" className="reveal">
              Career
            </SectionLabel>
            <h2 id="career-title" className="reveal mt-8 font-display text-h2">
              Five organisations, one <em className="text-lime">through-line</em>.
            </h2>
            <p className="reveal mt-6 max-w-sm text-mute-dark">
              From engineering, to digital growth, to leading marketing teams and the measurement behind them.
            </p>
          </div>
        </div>

        <ol className="relative md:col-span-7 md:col-start-6">
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line-dark" />
          {visibleCareer.map((c, i) => (
            <li key={c.organisation} className="reveal relative pb-14 pl-12 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 top-2 size-[15px] rounded-full border-2 ${
                  i === 0 ? "border-lime bg-lime" : "border-paper/40 bg-ink"
                }`}
              />
              <p className="eyebrow text-mute-dark">
                <time>{c.start}</time> to <time>{c.end}</time>
              </p>
              <h3 className="mt-3 font-display text-h3">{c.organisation}</h3>
              <p className="mt-1 font-semibold text-lime">{c.role}</p>
              <p className="mt-4 max-w-xl text-paper/80">{c.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                {c.focus.map((f) => (
                  <li key={f} className="rounded-full border border-paper/20 px-3 py-1 text-paper/80">
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
