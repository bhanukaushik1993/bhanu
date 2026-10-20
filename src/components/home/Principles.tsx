import { principles } from "@/content/principles";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Principles({ index = "05" }: { index?: string }) {
  return (
    <section
      className="on-dark grain bg-ink py-24 text-paper md:py-36"
      aria-labelledby="principles-title"
    >
      <div className="container-site grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <SectionLabel index={index} tone="dark" className="reveal">
              Principles
            </SectionLabel>
            <h2
              id="principles-title"
              className="reveal mt-8 font-display text-h2"
            >
              How I <em className="text-lime">work</em>.
            </h2>
            <p className="reveal mt-6 max-w-sm text-mute-dark">
              A few beliefs I keep coming back to, whether I&apos;m leading a
              team, planning a budget or writing a report.
            </p>
          </div>
        </div>
        <ol className="md:col-span-7 md:col-start-6">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="group relative py-10 first:pt-0 md:py-12"
            >
              <span
                aria-hidden
                className="rule-grow absolute inset-x-0 bottom-0 h-px bg-line-dark"
              />
              <div className="reveal grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[5rem_1fr]">
                <span className="font-display text-3xl text-lime md:text-4xl">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-h3 transition-colors duration-500 group-hover:text-lime">
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-paper/75">{p.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
