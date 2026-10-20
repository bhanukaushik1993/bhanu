const areas = [
  {
    title: "Growth strategy",
    line: "Finding where growth will really come from, and being honest about what to stop doing.",
  },
  {
    title: "Marketing analytics",
    line: "Turning scattered data into a handful of numbers your leadership team can trust.",
  },
  {
    title: "AI in marketing",
    line: "Using AI where it actually saves your team time, without letting quality slip.",
  },
  {
    title: "Performance & revenue",
    line: "Making every rupee and dollar of media spend answer to revenue, not just clicks.",
  },
];

/** Replaces the old drifting type band: a short, plain-language intro and the four areas I work on. */
export function WhatIDo() {
  return (
    <section
      className="on-dark border-t border-line-dark bg-ink py-20 text-paper md:py-28"
      aria-labelledby="what-i-do-title"
    >
      <div className="container-site">
        <h2
          id="what-i-do-title"
          className="reveal max-w-4xl font-display text-h3"
        >
          I&apos;ve spent the last ten years helping universities, software
          companies and global organisations grow.
          <span className="text-mute-dark">
            {" "}
            These are the four things I&apos;m usually brought in for.
          </span>
        </h2>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a, i) => (
            <li
              key={a.title}
              className="reveal group relative flex flex-col bg-ink p-7 transition-colors duration-500 hover:bg-ink-2 md:p-8"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-lime transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
              <span className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-full border border-paper/20 text-sm font-semibold text-lime transition-colors duration-500 group-hover:border-lime">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-10 text-xl font-semibold tracking-tight md:text-2xl">
                {a.title}
              </h3>
              <p className="mt-3 text-mute-dark">{a.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
