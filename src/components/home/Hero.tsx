import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { HeroVideo } from "./HeroVideo";
import poster from "@/assets/hero/hero-poster.jpg";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  const words = [...site.disciplines, site.disciplines[0]];
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink text-paper">
      <div className="container-site grid min-h-[100svh] grid-cols-1 content-center gap-10 pb-12 pt-28 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-16 lg:pt-32">
        <div className="lg:col-span-7">
          <p
            className="eyebrow enter flex items-center gap-3 text-mute-dark"
            style={d(0.05)}
          >
            <span className="size-2 rounded-full bg-lime" />
            <span>
              {site.name}
              <span className="hidden sm:inline"> · Marketing leader</span>
            </span>
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,1rem+4.3vw,5.6rem)] leading-[1] md:mt-8">
            <span className="wipe" style={d(0.1)}>
              I turn marketing
            </span>{" "}
            <span className="wipe" style={d(0.22)}>
              into <em className="text-lime">measurable</em>
            </span>{" "}
            <span className="wipe" style={d(0.34)}>
              business growth.
            </span>
          </h1>

          <div
            className="enter mt-7 flex flex-wrap items-baseline gap-x-3 text-lg md:text-xl"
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
            className="enter mt-6 max-w-xl text-lede text-paper/85"
            style={d(0.85)}
          >
            {site.subheadline}
          </p>

          <div className="enter mt-9 flex flex-wrap gap-3" style={d(1)}>
            <Button href="/contact" connect>
              Connect with me
            </Button>
            <Button href="/about" variant="ghost-dark">
              More about me
            </Button>
          </div>
        </div>

        <div
          className="enter -mx-[clamp(1rem,0.4rem+3vw,3rem)] sm:mx-0 lg:col-span-5"
          style={d(0.4)}
        >
          <HeroVideo poster={poster} />
        </div>
      </div>
    </section>
  );
}
