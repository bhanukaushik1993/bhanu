import { Button } from "@/components/ui/Button";

export function ClosingCta() {
  return (
    <section
      className="relative overflow-hidden bg-lime py-24 text-ink md:py-36"
      aria-labelledby="closing-title"
    >
      <svg
        aria-hidden
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M0 380 C 300 360, 520 300, 760 230 S 1200 80, 1440 20"
          fill="none"
          stroke="#111210"
          strokeOpacity="0.14"
          strokeWidth="2"
        />
      </svg>
      <div className="container-site relative">
        <h2
          id="closing-title"
          className="reveal max-w-[12ch] font-display text-[clamp(3rem,1rem+6.2vw,8rem)] leading-[0.95] tracking-tight"
        >
          Got a growth problem? I&apos;d love to <em>hear it.</em>
        </h2>
        <div className="reveal mt-12 flex flex-wrap gap-3">
          <Button href="/contact" connect variant="ink">
            Tell me about it
          </Button>
          <Button href="/about#career" variant="ghost-light">
            See my career
          </Button>
        </div>
      </div>
    </section>
  );
}
