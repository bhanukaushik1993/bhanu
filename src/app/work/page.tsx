import type { Metadata } from "next";
import { visibleCaseStudies } from "@/content/case-studies";
import { PageHero } from "@/components/ui/PageHero";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { ClosingCta } from "@/components/home/ClosingCta";
import { disclosure, showWork } from "@/content/site";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected marketing case studies: organic growth and site migrations, executive measurement, and higher-education digital growth.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  if (!showWork) notFound();
  return (
    <>
      <PageHero
        label="Selected work"
        title={
          <>
            Problem, decisions, <em className="text-lime">result</em>.
          </>
        }
        intro="Good marketing work starts with a real business problem. In each story below I explain what was going on, what my role was, what we decided and how it turned out."
      />
      <section className="on-dark bg-ink pb-24 text-paper md:pb-36">
        <div className="container-site space-y-24 border-t border-line-dark pt-20 md:space-y-36 md:pt-28">
          {visibleCaseStudies.map((cs, i) => (
            <CaseStudyCard
              key={cs.slug}
              cs={cs}
              index={i + 1}
              flip={i % 2 === 1}
            />
          ))}
        </div>
        <p className="container-site mt-24 max-w-4xl text-sm text-mute-dark">
          {disclosure}
        </p>
      </section>
      <ClosingCta />
    </>
  );
}
