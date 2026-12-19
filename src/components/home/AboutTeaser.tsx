import Image from "next/image";
import { photos } from "@/content/photos";
import { visibleCareer } from "@/content/career";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

export function AboutTeaser() {
  const photo = photos.portrait;
  const steps = [...visibleCareer].reverse();
  return (
    <section
      className="overflow-hidden bg-paper py-24 md:py-36"
      aria-labelledby="about-title"
    >
      <div className="container-site grid items-center gap-14 md:grid-cols-12">
        {photo.showOnSite && (
          <figure className="md:col-span-5">
            <div className="reveal-img relative aspect-[3/4] overflow-hidden bg-paper-3">
              <Image
                src={photo.src}
                alt={photo.alt}
                sizes="(min-width: 768px) 38vw, 100vw"
                placeholder="blur"
                quality={70}
                className="h-full w-full object-cover"
                style={{ objectPosition: photo.position }}
              />
            </div>
            {photo.caption && (
              <figcaption className="mt-3 text-sm text-mute-light">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        )}

        <div
          className={
            photo.showOnSite ? "md:col-span-6 md:col-start-7" : "md:col-span-8"
          }
        >
          <SectionLabel index="04" className="reveal">
            About
          </SectionLabel>
          <h2 id="about-title" className="reveal mt-8 font-display text-h2">
            From engineering to <em>marketing leadership</em>.
          </h2>
          <p className="reveal mt-8 text-lede">
            I started as an engineer, found my way into digital marketing, and
            never looked back. Along the way I learned that the best marketing
            joins up strategy, measurement and the people doing the work.
            That&apos;s still what I spend my days on, now with AI in the mix.
          </p>

          <ol
            className="reveal mt-12 grid grid-cols-5 border-t border-ink/80"
            aria-label="Career path"
          >
            {steps.map((c) => (
              <li key={c.organisation} className="group relative pt-5 pr-2">
                <span className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-ink transition-colors group-last:bg-lime-deep" />
                <span className="block font-display text-2xl leading-none md:text-3xl">
                  {c.startYear}
                </span>
                <span className="mt-2 block text-xs font-medium leading-snug text-mute-light">
                  {c.organisation
                    .replace(" (GMAC)", "")
                    .replace("Graduate Management Admission Council", "GMAC")}
                </span>
              </li>
            ))}
          </ol>

          <div className="reveal mt-12">
            <Button href="/about" variant="ink">
              More about me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
