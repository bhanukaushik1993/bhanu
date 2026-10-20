import Image from "next/image";
import { site } from "@/content/site";
import { photos } from "@/content/photos";
import { Button } from "@/components/ui/Button";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Abstract growth motif: grid, a rising line and four numbered markers (one per discipline). */
function GrowthMotif() {
  const markers = [
    { x: 330, y: 879, n: "01" },
    { x: 700, y: 840, n: "02" },
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="draw pointer-events-none absolute inset-0 hidden h-full w-full md:block"
    >
      <defs>
        <linearGradient id="hero-line" x1="0" x2="1">
          <stop offset="0" stopColor="#4169ff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#4169ff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#d7ff36" />
        </linearGradient>
      </defs>
      {[180, 360, 540, 720].map((y) => (
        <line
          key={y}
          x1="0"
          x2="1440"
          y1={y}
          y2={y}
          stroke="#f2efe6"
          strokeOpacity="0.07"
          style={{ "--len": 1440, "--d": "0.1s" } as React.CSSProperties}
        />
      ))}
      <path
        d="M-20 885 C 300 880, 560 870, 700 840 S 800 720, 860 560 S 1100 260, 1480 60"
        fill="none"
        stroke="url(#hero-line)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        style={{ "--len": 1800, "--d": "0.5s" } as React.CSSProperties}
      />
      <path
        d="M-20 895 C 400 893, 900 860, 1480 640"
        fill="none"
        stroke="#f2efe6"
        strokeOpacity="0.16"
        strokeDasharray="4 8"
        style={{ "--len": 1600, "--d": "0.8s" } as React.CSSProperties}
      />
      {markers.map((m, i) => (
        <g key={m.n} className="pop" style={d(1.3 + i * 0.18)}>
          <circle cx={m.x} cy={m.y} r="5" fill="#d7ff36" />
          <circle cx={m.x} cy={m.y} r="14" fill="none" stroke="#d7ff36" strokeOpacity="0.35" />
        </g>
      ))}
    </svg>
  );
}

export function Hero() {
  const words = [...site.disciplines, site.disciplines[0]];
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink text-paper">
      <GrowthMotif />
      <div className="container-site relative grid min-h-[100svh] grid-cols-1 content-end gap-10 pb-10 pt-28 md:grid-cols-12 md:content-center md:items-center md:gap-8 md:pb-16 md:pt-32">
        {/* Portrait: full-bleed behind the text on mobile, framed column on desktop */}
        <div className="portrait-frame absolute inset-0 -z-10 overflow-hidden md:relative md:inset-auto md:z-0 md:order-2 md:col-span-5 md:col-start-8 md:aspect-[4/5] md:max-h-[78svh] md:w-full">
          <Image
            src={photos.portrait.src}
            alt={photos.portrait.alt}
            priority
            fetchPriority="high"
            quality={75}
            sizes="(min-width: 768px) 40vw, 165vw"
            placeholder="blur"
            className="h-full w-full object-cover"
            style={{ objectPosition: photos.portrait.position }}
          />
          <div aria-hidden className="portrait-shutter absolute inset-0 bg-ink [border-left:6px_solid_var(--color-lime)] motion-reduce:hidden" />
          {/* mobile legibility gradient */}
          <div
            aria-hidden
            className="absolute inset-0 md:hidden"
            style={{ backgroundImage: "linear-gradient(to top, #111210 30%, rgb(17 18 16 / 0.7) 55%, rgb(17 18 16 / 0) 80%)" }}
          />
          <div aria-hidden className="absolute inset-0 hidden ring-1 ring-inset ring-paper/10 md:block" />
          <p className="absolute bottom-4 left-4 hidden items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-medium backdrop-blur md:inline-flex">
            <span className="size-1.5 rounded-full bg-lime" />
            {site.name}
          </p>
        </div>

        <div className="md:order-1 md:col-span-7">
          <p className="eyebrow enter flex items-center gap-3 text-mute-dark" style={d(0.05)}>
            <span className="size-2 rounded-full bg-lime" />
            <span>
              {site.name}
              <span className="hidden sm:inline"> · Marketing leader</span>
            </span>
          </p>

          <h1 className="mt-6 font-display text-display tracking-[-0.01em] md:mt-8">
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

          <div className="enter mt-7 flex flex-wrap items-baseline gap-x-3 text-lg md:mt-9 md:text-2xl" style={d(0.7)}>
            <span className="text-mute-dark">Working across</span>
            <span className="kinetic font-display-italic text-[1.35em] text-lime" aria-hidden>
              <span>
                {words.map((w, i) => (
                  <span key={`${w}-${i}`}>{w}</span>
                ))}
              </span>
            </span>
            <span className="kinetic ml-1 self-center max-sm:!hidden text-xs font-semibold tracking-[0.16em] text-mute-dark" aria-hidden>
              <span>
                {words.map((_, i) => (
                  <span key={i}>{`0${(i % site.disciplines.length) + 1} / 0${site.disciplines.length}`}</span>
                ))}
              </span>
            </span>
            <span className="sr-only">{site.disciplines.join(", ")}</span>
          </div>

          <p className="enter mt-6 max-w-xl text-lede text-paper/85" style={d(0.85)}>
            {site.subheadline}
          </p>

          <div className="enter mt-9 flex flex-wrap gap-3" style={d(1)}>
            <Button href="/work">Explore my work</Button>
            <Button href="/contact" variant="ghost-dark">
              Discuss a growth challenge
            </Button>
          </div>
        </div>
      </div>

      <div className="container-site relative hidden items-center justify-between border-t border-line-dark py-5 text-xs uppercase tracking-[0.16em] text-mute-dark md:flex">
        <span>In digital marketing since 2016</span>
        <span className="flex items-center gap-3">
          <span aria-hidden className="relative block h-8 w-px overflow-hidden bg-paper/15">
            <span className="absolute inset-x-0 top-0 h-3 bg-lime motion-safe:animate-[scroll-cue_2s_ease-in-out_infinite]" />
          </span>
          Scroll
        </span>
        <span>Strategy · Measurement · People · AI</span>
      </div>
    </section>
  );
}
