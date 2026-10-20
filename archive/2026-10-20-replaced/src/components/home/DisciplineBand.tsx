import { site } from "@/content/site";

/** Two rows of oversized type that drift with scroll position (CSS scroll-driven; static otherwise). */
export function DisciplineBand() {
  const row = [...site.disciplines, ...site.disciplines];
  return (
    <section
      aria-hidden
      className="overflow-hidden border-y border-line-dark bg-ink py-8 text-paper md:py-12"
    >
      <div className="drift flex w-max gap-10 whitespace-nowrap font-display text-[clamp(3rem,8vw,7.5rem)] leading-none">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={i % 2 ? "font-display-italic text-lime" : ""}>
              {w}
            </span>
            <span className="inline-block size-3 rounded-full bg-paper/30 md:size-4" />
          </span>
        ))}
      </div>
      <div className="drift-rev mt-3 flex w-max gap-10 whitespace-nowrap font-display text-[clamp(3rem,8vw,7.5rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgb(244_241_234/0.35)]">
        {[
          "Strategy",
          "Measurement",
          "People",
          "AI",
          "Strategy",
          "Measurement",
          "People",
          "AI",
        ].map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            {w}
            <span className="inline-block size-3 rounded-full border border-paper/30 md:size-4" />
          </span>
        ))}
      </div>
    </section>
  );
}
