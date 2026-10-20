import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { relationshipLabel } from "@/content/case-studies";
import { CaseArt } from "./CaseArt";
import { Arrow } from "./Arrow";
import { MetricValue } from "./MetricValue";

export function CaseStudyCard({ cs, index, flip = false }: { cs: CaseStudy; index: number; flip?: boolean }) {
  const lead = cs.metrics[0];
  return (
    <article className="group relative grid items-center gap-8 md:grid-cols-12 md:gap-10">
      <div className={`reveal-img relative aspect-[4/3] overflow-hidden md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}>
        <CaseArt
          variant={cs.art}
          className="transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 font-display text-6xl leading-none text-paper/90 md:left-6 md:top-6 md:text-8xl">
          {String(index).padStart(2, "0")}
        </span>
        {lead && (
          <div className="absolute bottom-3 right-3 max-w-[75%] bg-lime px-3 py-2 md:px-4 md:py-3 text-ink md:bottom-6 md:right-6">
            <p className="font-display text-2xl leading-none md:text-4xl">
              <MetricValue value={lead.value} />
            </p>
            <p className="mt-1 text-[0.7rem] font-semibold leading-tight md:text-xs">{lead.label}</p>
          </div>
        )}
      </div>

      <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : ""}`}>
        <p className="eyebrow reveal flex flex-wrap gap-x-3 gap-y-1 text-mute-dark">
          <span className="text-lime">{cs.kicker}</span>
          <span>{relationshipLabel[cs.relationship]}</span>
        </p>
        <h3 className="reveal mt-4 font-display text-h3">
          <Link href={`/work/${cs.slug}`} className="after:absolute after:inset-0">
            {cs.title}
          </Link>
        </h3>
        <p className="reveal mt-3 text-sm font-medium text-paper/70">
          {cs.organisation} · {cs.role}
        </p>
        <p className="reveal mt-5 text-paper/85">{cs.summary}</p>
        <p className="reveal mt-7 inline-flex items-center gap-3 font-semibold text-lime">
          Read the case study
          <span className="grid size-10 place-items-center rounded-full border border-lime/40 transition-all duration-500 group-hover:translate-x-1 group-hover:bg-lime group-hover:text-ink">
            <Arrow />
          </span>
        </p>
      </div>
    </article>
  );
}
