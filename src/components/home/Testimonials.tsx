import { site } from "@/content/site";
import { visibleTestimonials, type Testimonial } from "@/content/testimonials";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Arrow } from "@/components/ui/Arrow";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="mr-5 flex w-[min(84vw,26rem)] shrink-0 flex-col rounded-2xl bg-paper p-7 text-ink shadow-[0_18px_40px_-24px_rgb(17_18_16/0.45)] md:p-8">
      <svg
        aria-hidden
        viewBox="0 0 40 30"
        className="h-6 w-8 text-ink"
        fill="currentColor"
      >
        <path d="M0 30V17C0 7 6 1 15 0l1 5c-5 1-8 5-8 10h7v15H0zm24 0V17c0-10 6-16 15-17l1 5c-5 1-8 5-8 10h7v15H24z" />
      </svg>
      <blockquote className="mt-5 flex-1 text-[1.02rem] leading-relaxed">
        <p>{t.quote}</p>
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3 border-t border-line-light pt-5">
        {t.photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- tiny pre-sized avatar
          <img
            src={t.photo}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            className="size-11 shrink-0 rounded-full object-cover ring-2 ring-lime-deep"
          />
        ) : (
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-paper ring-2 ring-lime-deep"
          >
            {initials(t.name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block font-semibold">{t.name}</span>
          <span className="block text-sm leading-snug text-mute-light">
            {t.headline}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * LinkedIn recommendations on a slow strip that moves left to right. CSS only:
 * it pauses on hover or keyboard focus, has a pause control, and becomes a
 * swipeable row when the visitor prefers reduced motion.
 */
export function Testimonials() {
  const list = visibleTestimonials;
  if (!list.length) return null;
  return (
    <section
      className="testimonials overflow-hidden bg-lime py-24 text-ink md:py-32"
      aria-labelledby="testimonials-title"
    >
      <div className="container-site flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-2xl">
          <SectionLabel className="reveal">Kind words</SectionLabel>
          <h2
            id="testimonials-title"
            className="reveal mt-8 font-display text-h2"
          >
            What people I&apos;ve worked with <em>say</em>.
          </h2>
        </div>
        <div className="reveal flex items-center gap-3 text-sm">
          <label className="testimonials-toggle cursor-pointer rounded-full border border-ink/30 px-4 py-2 font-medium transition-colors hover:border-ink hover:bg-ink hover:text-lime">
            <input type="checkbox" className="sr-only" />
            <span className="when-running">Pause</span>
            <span className="when-paused">Play</span>
            <span className="sr-only"> the moving testimonials</span>
          </label>
          <a
            href={`${site.social.linkedin}details/recommendations/`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-semibold"
          >
            <span className="link-underline">See them on LinkedIn</span>
            <Arrow direction="up-right" className="size-3.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="testimonials-viewport mt-14 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="testimonials-track flex w-max">
          {list.map((t) => (
            <Card key={t.name} t={t} />
          ))}
          {/* second copy makes the loop seamless; hidden from assistive tech */}
          <div aria-hidden className="contents">
            {list.map((t) => (
              <Card key={`${t.name}-2`} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
