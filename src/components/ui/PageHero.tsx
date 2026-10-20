import { SectionLabel } from "./SectionLabel";

type Props = { label: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode };

/** Dark editorial header shared by inner pages. */
export function PageHero({ label, title, intro, children }: Props) {
  return (
    <section className="grain on-dark relative overflow-hidden bg-ink pb-16 pt-36 text-paper md:pb-24 md:pt-48">
      <svg
        aria-hidden
        viewBox="0 0 600 600"
        className="draw pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] opacity-60 md:-right-16 md:top-16 md:h-[40rem] md:w-[40rem]"
      >
        <circle cx="300" cy="300" r="290" fill="none" stroke="#f2efe6" strokeOpacity="0.1" style={{ "--len": 1830 } as React.CSSProperties} />
        <circle cx="300" cy="300" r="200" fill="none" stroke="#4169ff" strokeOpacity="0.5" style={{ "--len": 1260, "--d": "0.3s" } as React.CSSProperties} />
        <path d="M10 520 C 180 500, 260 420, 330 300 S 470 90, 590 60" fill="none" stroke="#d7ff36" strokeWidth="2" style={{ "--len": 800, "--d": "0.6s" } as React.CSSProperties} />
        <circle className="pop" cx="590" cy="60" r="7" fill="#d7ff36" style={{ "--d": "1.6s" } as React.CSSProperties} />
      </svg>
      <div className="container-site relative">
        <SectionLabel tone="dark" className="enter">
          {label}
        </SectionLabel>
        <h1 className="mt-8 max-w-[14ch] font-display text-display">
          <span className="wipe" style={{ "--d": "0.1s" } as React.CSSProperties}>
            {title}
          </span>
        </h1>
        {intro && (
          <p className="enter mt-8 max-w-2xl text-lede text-mute-dark" style={{ "--d": "0.5s" } as React.CSSProperties}>
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
