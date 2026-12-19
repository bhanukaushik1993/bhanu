import type { Metadata } from "next";
import Image from "next/image";
import { photos, type PhotoKey } from "@/content/photos";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CareerTimeline } from "@/components/about/CareerTimeline";
import { Principles } from "@/components/home/Principles";
import { WaysToWork } from "@/components/home/WaysToWork";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Button } from "@/components/ui/Button";
import { JsonLd, breadcrumbSchema, personSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About",
  description:
    "From engineering at Wipro to marketing leadership: Bhanu Pratap Kaushik's background, career timeline and working principles.",
  alternates: { canonical: "/about" },
};

const gallery: PhotoKey[] = ["stageTalk", "metaEvent", "innerCircle"];

export default function AboutPage() {
  const p = photos.portrait;
  const shown = gallery.filter((k) => photos[k].showOnSite);
  return (
    <>
      <JsonLd
        data={[
          personSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <PageHero
        label="About"
        title={
          <>
            Technical roots, <em className="text-lime">commercial</em> focus.
          </>
        }
        intro="Hi, I'm Bhanu. I've spent my career joining up marketing strategy, measurement, people and, lately, AI, so that marketing shows up in the results a business actually cares about."
      />

      <section className="bg-paper py-24 md:py-32">
        <div className="container-site grid gap-14 md:grid-cols-12">
          <figure className="md:col-span-5">
            <div className="reveal-img relative aspect-[3/4] overflow-hidden bg-paper-3">
              <Image
                src={p.src}
                alt={p.alt}
                sizes="(min-width: 768px) 38vw, 100vw"
                placeholder="blur"
                quality={75}
                className="h-full w-full object-cover"
                style={{ objectPosition: p.position }}
              />
            </div>
          </figure>
          <div className="space-y-6 text-lede md:col-span-6 md:col-start-7">
            <SectionLabel index="01" className="reveal">
              The short version
            </SectionLabel>
            <p className="reveal mt-8 font-display text-h3">
              I started as an engineer, found my way into digital marketing, and
              never looked back.
            </p>
            <p className="reveal">
              My career began as a project engineer at Wipro. That engineering
              foundation is why I measure before I spend. At MyThemeShop, the
              team behind Rank Math SEO, I moved into digital marketing:
              affiliates, campaigns and a product launch.
            </p>
            <p className="reveal">
              At BML Munjal University I helped take a regional university
              national. At the Graduate Management Admission Council (GMAC),
              the people behind the GMAT and mba.com, I went from running SEO
              to owning marketing and analytics for India and South Asia.
            </p>
            <p className="reveal">
              Today I&apos;m Head of Marketing &amp; Operations at GrowthTrack
              Info Tech, a growth agency for universities and education brands.
              I report to the CEO, lead a large team and spend my days on growth
              strategy, client delivery and putting AI to good use.
            </p>
            <div className="reveal flex flex-wrap gap-3 pt-4">
              <Button href="/contact" connect variant="ink">
                Connect with me
              </Button>
              <Button
                href={site.social.linkedin}
                external
                variant="ghost-light"
              >
                LinkedIn profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CareerTimeline />

      {shown.length > 0 && (
        <section
          className="overflow-hidden bg-paper py-24 md:py-32"
          aria-labelledby="field-title"
        >
          <div className="container-site">
            <SectionLabel index="03" className="reveal">
              In the field
            </SectionLabel>
            <h2
              id="field-title"
              className="reveal mt-8 max-w-3xl font-display text-h2"
            >
              Rooms, stages and <em>conversations</em>.
            </h2>
            <div className="mt-14 grid gap-6 md:grid-cols-12">
              {shown.map((k, i) => {
                const ph = photos[k];
                const span =
                  i === 0
                    ? "md:col-span-5"
                    : i === 1
                      ? "md:col-span-3 md:mt-24"
                      : "md:col-span-4 md:mt-8";
                return (
                  <figure key={k} className={span}>
                    <div
                      className={`reveal-img parallax relative overflow-hidden bg-paper-3 ${i === 2 ? "aspect-[4/3]" : "aspect-[3/4]"}`}
                    >
                      <Image
                        src={ph.src}
                        alt={ph.alt}
                        sizes="(min-width: 768px) 33vw, 100vw"
                        placeholder="blur"
                        quality={70}
                        className="h-full w-full object-cover"
                        style={{ objectPosition: ph.position }}
                      />
                    </div>
                    {ph.caption && (
                      <figcaption className="mt-3 text-sm text-mute-light">
                        {ph.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Principles index="04" />
      <WaysToWork index="05" />
      <ClosingCta />
    </>
  );
}
