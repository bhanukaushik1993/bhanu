import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudy, relationshipLabel, visibleCaseStudies } from "@/content/case-studies";
import { disclosure, showWork } from "@/content/site";
import { CaseArt } from "@/components/ui/CaseArt";
import { MetricValue } from "@/components/ui/MetricValue";
import { Arrow } from "@/components/ui/Arrow";
import { ClosingCta } from "@/components/home/ClosingCta";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { isStaticExport } from "@/lib/build";

export const dynamicParams = false;

export function generateStaticParams() {
  const list = showWork ? visibleCaseStudies.map((c) => ({ slug: c.slug })) : [];
  // A static export needs at least one path; the placeholder renders the 404 page.
  return list.length || !isStaticExport ? list : [{ slug: "none" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const cs = showWork ? getCaseStudy((await params).slug) : undefined;
  if (!cs) return { robots: { index: false } };
  return {
    title: cs.title,
    description: cs.summary,
    alternates: { canonical: `/work/${cs.slug}` },
    openGraph: { type: "article", title: cs.title, description: cs.summary, images: ["/brand/og-image.png"] },
  };
}

function Block({ n, title, items, lead = false }: { n: string; title: string; items: string[]; lead?: boolean }) {
  if (!items.length) return null;
  return (
    <section className="reveal grid gap-6 border-t border-line-light py-12 md:grid-cols-12 md:py-16">
      <h2 className="flex gap-4 md:col-span-4">
        <span className="font-display text-2xl text-mute-light">{n}</span>
        <span className="font-display text-3xl leading-tight md:text-4xl">{title}</span>
      </h2>
      <div className="space-y-4 md:col-span-7 md:col-start-6">
        {items.length === 1 || lead ? (
          items.map((t) => (
            <p key={t} className={lead ? "text-lede" : "text-lg"}>
              {t}
            </p>
          ))
        ) : (
          <ul className="space-y-4">
            {items.map((t) => (
              <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-3 text-lg">
                <span aria-hidden className="mt-[0.7em] h-[2px] w-3 bg-lime-deep" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const cs = showWork ? getCaseStudy((await params).slug) : undefined;
  if (!cs) notFound();
  const idx = visibleCaseStudies.findIndex((c) => c.slug === cs.slug);
  const next = visibleCaseStudies[(idx + 1) % visibleCaseStudies.length];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: cs.title, path: `/work/${cs.slug}` },
        ])}
      />
      <section className="on-dark relative overflow-hidden bg-ink pt-32 text-paper md:pt-44">
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="enter text-sm text-mute-dark">
            <Link href="/work" className="link-underline inline-flex items-center gap-2 hover:text-paper">
              <Arrow direction="left" className="size-3.5" /> All work
            </Link>
          </nav>
          <p className="eyebrow enter mt-10 flex flex-wrap gap-x-4 gap-y-2" style={{ "--d": "0.05s" } as React.CSSProperties}>
            <span className="text-lime">{cs.kicker}</span>
            <span className="text-mute-dark">{relationshipLabel[cs.relationship]}</span>
            <span className="text-mute-dark">{cs.industry}</span>
          </p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.3rem,1.3rem+3.4vw,4.9rem)] leading-[1.02]">
            <span className="wipe" style={{ "--d": "0.1s" } as React.CSSProperties}>
              {cs.title}
            </span>
          </h1>
          <dl className="enter mt-12 grid grid-cols-2 gap-6 border-t border-line-dark py-8 text-sm md:grid-cols-4" style={{ "--d": "0.5s" } as React.CSSProperties}>
            {[
              ["Organisation", cs.organisation],
              ["My role", cs.role],
              ["Relationship", relationshipLabel[cs.relationship]],
              ["Period", cs.period],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow text-mute-dark">{k}</dt>
                <dd className="mt-2 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="container-site">
          <div className="reveal-img aspect-[16/7] overflow-hidden">
            <CaseArt variant={cs.art} />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28" aria-label="Key outcomes">
        <div className="container-site">
          <dl className="grid gap-px border-y border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-3">
            {cs.metrics.map((m) => (
              <div key={m.label} className="reveal flex flex-col bg-paper py-10 sm:px-6">
                <dt className="order-2 mt-3 text-lg font-medium">{m.label}</dt>
                <dd className="order-1 font-display text-[clamp(2.6rem,1.8rem+2.4vw,4.25rem)] leading-none">
                  <MetricValue value={m.value} />
                </dd>
                {m.note && <dd className="order-3 mt-2 text-sm text-mute-light">{m.note}</dd>}
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-mute-light">
            Outcomes reflect work across wider teams. My contribution is described in the sections below.
          </p>

          <div className="mt-20">
            <Block n="01" title="Context & business problem" items={cs.context} lead />
            <Block n="02" title="My role & accountability" items={cs.accountability} />
            <Block n="03" title="The challenge" items={cs.challenge} />
            <Block n="04" title="Choices & execution" items={cs.actions} />
            <Block n="05" title="Outcome" items={cs.outcomes} />
            <Block n="06" title="What I took from it" items={cs.learned} />
          </div>
          <p className="mt-10 max-w-3xl border-l-2 border-ink/20 pl-4 text-sm text-mute-light">{disclosure}</p>
        </div>
      </section>

      {next && next.slug !== cs.slug && (
        <Link href={`/work/${next.slug}`} className="on-dark group block bg-ink py-20 text-paper md:py-28">
          <div className="container-site flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-mute-dark">Next case study</p>
              <p className="mt-4 max-w-4xl font-display text-h2 transition-colors duration-500 group-hover:text-lime">
                {next.title}
              </p>
            </div>
            <span className="grid size-16 place-items-center rounded-full border border-lime/40 text-lime transition-all duration-500 group-hover:bg-lime group-hover:text-ink">
              <Arrow className="size-6" />
            </span>
          </div>
        </Link>
      )}
      <ClosingCta />
    </>
  );
}
