import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PointerGlow } from "@/components/fx/PointerGlow";
import { HeroVideo } from "./HeroVideo";
import poster from "@/assets/hero/2026-12-19-career-film-poster.jpg";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * Text-led opening screen with a lime glow that follows the pointer, followed
 * by the video stage: the film starts as an inset card and opens to the full
 * screen as you scroll (see .video-stage in globals.css).
 */
export function Hero({ children }: { children?: React.ReactNode }) {
  const words = [...site.disciplines, site.disciplines[0]];
  return (
    <>
      <section className="hero on-dark grain relative isolate overflow-hidden bg-ink text-paper">
        <PointerGlow />
        <span aria-hidden className="hero-glow" />
        <div className="container-site flex min-h-[72svh] flex-col justify-end pb-10 pt-32 md:pb-12">
          <p
            className="eyebrow enter flex items-center gap-3 text-mute-dark"
            style={d(0.05)}
          >
            <span className="size-2 animate-pulse rounded-full bg-lime" />
            <span>
              {site.name}
              <span className="hidden sm:inline"> · Head of Marketing &amp; Operations</span>
            </span>
          </p>

          <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(3rem,0.8rem+7.4vw,8.75rem)] leading-[0.95] tracking-[-0.04em] md:mt-8">
            <span className="wipe" style={d(0.1)}>
              I turn marketing
            </span>{" "}
            <span className="wipe" style={d(0.22)}>
              into <em className="text-lime">measurable</em>
            </span>{" "}
            <span className="wipe" style={d(0.34)}>
              growth.
            </span>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line-dark pt-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <div
                className="enter flex flex-wrap items-baseline gap-x-3 text-lg md:text-xl"
                style={d(0.7)}
              >
                <span className="text-mute-dark">Working across</span>
                <span
                  className="kinetic font-semibold tracking-tight text-lime"
                  aria-hidden
                >
                  <span>
                    {words.map((w, i) => (
                      <span key={`${w}-${i}`}>{w}</span>
                    ))}
                  </span>
                </span>
                <span className="sr-only">{site.disciplines.join(", ")}</span>
              </div>
              <p
                className="enter mt-4 max-w-xl text-lede text-paper/85"
                style={d(0.85)}
              >
                {site.subheadline}
              </p>
            </div>
            <div
              className="enter flex flex-wrap gap-3 md:col-span-5 md:justify-end"
              style={d(1)}
            >
              <Button href="/contact" connect>
                Connect with me
              </Button>
              <Button href="/about" variant="ghost-dark">
                More about me
              </Button>
            </div>
          </div>
        </div>
      </section>

      {children}

      <section className="video-stage bg-ink" aria-label="Showreel">
        <div className="video-stage-sticky">
          <div className="video-stage-frame">
            <HeroVideo poster={poster} />
          </div>
        </div>
      </section>
    </>
  );
}
