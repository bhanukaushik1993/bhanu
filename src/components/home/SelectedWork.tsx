import { visibleCaseStudies } from "@/content/case-studies";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { Button } from "@/components/ui/Button";

export function SelectedWork() {
  if (!visibleCaseStudies.length) return null;
  return (
    <section
      className="on-dark bg-ink py-24 text-paper md:py-36"
      aria-labelledby="work-title"
    >
      <div className="container-site">
        <div className="grid gap-8 md:grid-cols-12">
          <SectionLabel index="03" tone="dark" className="reveal md:col-span-3">
            Selected work
          </SectionLabel>
          <div className="md:col-span-8 md:col-start-5">
            <h2 id="work-title" className="reveal font-display text-h2">
              Problem, decisions, <em className="text-lime">result</em>.
            </h2>
            <p className="reveal mt-6 max-w-2xl text-lede text-mute-dark">
              A few projects I&apos;m proud of. For each one I&apos;ve written
              down what the problem was, what we decided to do, and what
              happened next.
            </p>
          </div>
        </div>

        <div className="mt-20 space-y-24 md:mt-28 md:space-y-36">
          {visibleCaseStudies.slice(0, 5).map((cs, i) => (
            <CaseStudyCard
              key={cs.slug}
              cs={cs}
              index={i + 1}
              flip={i % 2 === 1}
            />
          ))}
        </div>

        <div className="reveal mt-20 flex justify-center md:mt-28">
          <Button href="/work" variant="ghost-dark">
            All work
          </Button>
        </div>
      </div>
    </section>
  );
}
