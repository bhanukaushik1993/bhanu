import type { Metadata } from "next";
import { publishedReviews } from "@/content/tools";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Tools & experiments",
  description:
    "Candid notes on marketing and AI tools, clearly separating first-hand testing from desk research.",
  alternates: { canonical: "/tools" },
};

const methods = [
  {
    label: "First-hand",
    body: "I used the tool on real work, over enough time to form a view. The note says what I used it for and when.",
  },
  {
    label: "Desk research",
    body: "Reviewed from documentation, demos or trials only. Useful for orientation; labelled so it is never mistaken for a test.",
  },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero
        label="Tools & experiments"
        title={
          <>
            Tools, tested <em className="text-lime">honestly</em>.
          </>
        }
        intro="Honest notes on the marketing, analytics and AI tools I use or try out: what they're good for, where they fall short, and how I tested them."
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-mute-light">How reviews are labelled</p>
            <ul className="mt-6 space-y-6">
              {methods.map((m) => (
                <li key={m.label} className="border-t border-ink pt-5">
                  <p className="font-display text-3xl">{m.label}</p>
                  <p className="mt-2 text-mute-light">{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            {publishedReviews.length === 0 ? (
              <div className="flex h-full flex-col justify-center border border-dashed border-ink/30 p-8 md:p-12">
                <p className="eyebrow text-mute-light">
                  No reviews published yet
                </p>
                <p className="mt-5 font-display text-h3">
                  The first reviews will appear here once the testing is done,
                  not before.
                </p>
                <div className="mt-8">
                  <Button href={site.social.linkedin} external variant="ink">
                    Follow along on LinkedIn
                  </Button>
                </div>
              </div>
            ) : (
              <ul className="space-y-6">
                {publishedReviews.map((r) => (
                  <li key={r.slug} className="border-t border-ink pt-6">
                    <p className="eyebrow flex gap-3 text-mute-light">
                      <span className="text-ink">{r.category}</span>
                      <span>
                        {r.method === "first-hand"
                          ? "First-hand"
                          : "Desk research"}
                      </span>
                      {r.testedOn && <span>Tested {r.testedOn}</span>}
                    </p>
                    <h2 className="mt-3 font-display text-h3">{r.name}</h2>
                    <p className="mt-3 text-mute-light">{r.verdict}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
