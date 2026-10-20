import type { Metadata } from "next";
import { site } from "@/content/site";
import { visiblePathways } from "@/content/pathways";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { LeadForm } from "@/components/contact/LeadForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Bhanu Pratap Kaushik about leadership roles, growth advisory or marketing measurement.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Let&apos;s <em className="text-lime">connect</em>.
          </>
        }
        intro="Whether you're hiring or stuck on a growth problem, I'd be glad to hear from you. Drop me a note below and I'll reply personally. I read every message."
      >
        <div
          className="enter mt-10 flex flex-wrap gap-3"
          style={{ "--d": "0.7s" } as React.CSSProperties}
        >
          <Button href="#connect">Write to me</Button>
          <Button href={site.social.linkedin} external variant="ghost-dark">
            Message me on LinkedIn
          </Button>
          {site.email && (
            <Button href={`mailto:${site.email}`} variant="ghost-dark">
              {site.email}
            </Button>
          )}
        </div>
      </PageHero>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <div
            id="connect"
            className="grid scroll-mt-28 gap-10 border-b border-ink pb-20 md:grid-cols-12 md:pb-28"
          >
            <div className="md:col-span-4">
              <p className="eyebrow text-mute-light">Connect with me</p>
              <h2 className="mt-4 font-display text-h3">
                Tell me what you&apos;re working on.
              </h2>
              <p className="mt-4 text-mute-light">
                A few lines is plenty. I&apos;ll come back to you personally.
              </p>
            </div>
            <div className="md:col-span-8">
              <LeadForm idPrefix="contact" />
            </div>
          </div>

          <p className="eyebrow mt-20 text-mute-light">
            Helpful to include in your message
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="bg-paper-2 p-8 md:p-10">
              <p className="font-display text-h3">
                For leadership teams & recruiters
              </p>
              <ul className="mt-6 space-y-3 text-lg">
                {[
                  "The role and its remit",
                  "The team and who it reports to",
                  "What success looks like in the first year",
                ].map((t) => (
                  <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.75em] h-[2px] w-3 bg-ink"
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-paper-2 p-8 md:p-10">
              <p className="font-display text-h3">
                For founders & business leaders
              </p>
              <ul className="mt-6 space-y-3 text-lg">
                {[
                  "The growth problem in a sentence or two",
                  "What you've already tried",
                  "How you measure success today",
                ].map((t) => (
                  <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.75em] h-[2px] w-3 bg-ink"
                    />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20">
            <p className="eyebrow border-b border-ink pb-3">
              What we could talk about
            </p>
            <ul>
              {visiblePathways.map((p) => (
                <li key={p.id} className="group">
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-6 border-b border-line-light py-6"
                  >
                    <span>
                      <span className="block font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.6rem)] leading-tight transition-transform duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-2">
                        {p.title}
                      </span>
                      <span className="mt-1 block text-mute-light">
                        {p.description}
                      </span>
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors group-hover:bg-ink group-hover:text-paper">
                      <Arrow direction="up-right" />
                    </span>
                    <span className="sr-only">
                      Discuss on LinkedIn (opens in a new tab)
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
