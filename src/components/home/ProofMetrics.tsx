import { visibleMetrics } from "@/content/metrics";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MetricValue } from "@/components/ui/MetricValue";

export function ProofMetrics() {
  if (!visibleMetrics.length) return null;
  return (
    <section className="bg-paper py-24 md:py-36" aria-labelledby="proof-title">
      <div className="container-site">
        <div className="grid gap-8 md:grid-cols-12">
          <SectionLabel index="01" className="reveal md:col-span-3">
            Proof
          </SectionLabel>
          <h2
            id="proof-title"
            className="reveal font-display text-h2 md:col-span-8 md:col-start-5"
          >
            A few numbers I&apos;m <em>proud of</em>.
          </h2>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden border-y border-line-light bg-line-light sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {visibleMetrics.map((m, i) => (
            <div
              key={m.id}
              className="reveal group relative flex flex-col bg-paper px-1 py-10 sm:px-6 lg:py-14"
              style={{ animationRangeStart: `entry ${i * 6}%` }}
            >
              <dt className="order-2 mt-4 text-[1.05rem] font-medium leading-snug">
                {m.label}
              </dt>
              <dd className="order-1 font-display text-[clamp(2.8rem,1.9rem+2.2vw,4.5rem)] leading-none tracking-tight">
                <MetricValue value={m.value} />
              </dd>
              <dd className="order-3 mt-auto pt-6 text-sm text-mute-light">
                <span className="mb-4 block h-[3px] w-10 bg-lime-deep transition-all duration-500 group-hover:w-20" />
                {m.context}
              </dd>
            </div>
          ))}
        </dl>
        <p className="reveal mt-6 max-w-3xl text-sm text-mute-light">
          Each number sits with the role I held at the time. Where a whole team
          made it happen, I&apos;ve said so.
        </p>
      </div>
    </section>
  );
}
