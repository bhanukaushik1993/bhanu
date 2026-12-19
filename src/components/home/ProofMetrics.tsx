import { visibleMetrics } from "@/content/metrics";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MetricValue } from "@/components/ui/MetricValue";
import { CountUp } from "@/components/fx/CountUp";

export function ProofMetrics() {
  if (!visibleMetrics.length) return null;
  return (
    <section
      className="on-dark grain relative overflow-hidden bg-ink py-24 text-paper md:py-36"
      aria-labelledby="proof-title"
    >
      <span aria-hidden className="proof-orb" />
      <div className="container-site relative">
        <div className="grid gap-8 md:grid-cols-12">
          <SectionLabel index="01" tone="dark" className="reveal md:col-span-3">
            Proof
          </SectionLabel>
          <h2
            id="proof-title"
            className="reveal font-display text-h2 md:col-span-8 md:col-start-5"
          >
            A few numbers I&apos;m <em className="text-lime">proud of</em>.
          </h2>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden border-y border-line-dark bg-line-dark sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {visibleMetrics.map((m, i) => (
            <div
              key={m.id}
              className="reveal group relative flex flex-col bg-ink px-1 py-10 transition-colors duration-500 hover:bg-ink-2 sm:px-6 lg:py-14"
              style={{ animationRangeStart: `entry ${i * 6}%` }}
            >
              <dt className="order-2 mt-4 text-[1.05rem] font-medium leading-snug text-paper/90">
                {m.label}
              </dt>
              <dd className="order-1 font-display text-[clamp(3rem,1.9rem+2.8vw,5.25rem)] leading-none tracking-tight text-lime">
                {m.value.includes("→") ? (
                  <MetricValue value={m.value} />
                ) : (
                  <CountUp value={m.value} />
                )}
              </dd>
              <dd className="order-3 mt-auto pt-6 text-sm text-mute-dark">
                <span className="mb-4 block h-[3px] w-10 bg-lime transition-all duration-500 group-hover:w-20" />
                {m.context}
              </dd>
            </div>
          ))}
        </dl>
        <p className="reveal mt-6 max-w-3xl text-sm text-mute-dark">
          Each number sits with the role I held at the time. Where a whole team
          made it happen, I&apos;ve said so.
        </p>
      </div>
    </section>
  );
}
