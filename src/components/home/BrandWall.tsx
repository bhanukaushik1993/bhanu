import { visibleBrands } from "@/content/brands";
import { disclosure } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Arrow } from "@/components/ui/Arrow";
import { PointerGlow } from "@/components/fx/PointerGlow";

export function BrandWall() {
  const brands = visibleBrands();
  return (
    <section
      className="bg-paper-2 py-24 md:py-32"
      aria-labelledby="brands-title"
    >
      <div className="container-site">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="03" className="reveal">
              Brands
            </SectionLabel>
            <h2 id="brands-title" className="reveal mt-8 font-display text-h2">
              Brands I&apos;ve <em>worked with</em>
            </h2>
          </div>
          <p className="reveal text-lede text-mute-light md:col-span-5">
            Organisations I&apos;ve worked for in-house, and brands I&apos;ve
            managed through agency roles, across education, technology and SaaS.
          </p>
        </div>

        <ul className="brand-grid mt-14 grid grid-cols-2 gap-px border border-line-light bg-line-light sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          <PointerGlow as="li" />
          {brands.map((b) => (
            <li
              key={b.slug}
              className="reveal group relative flex aspect-[16/10] items-center justify-center bg-paper-2 p-4 transition-colors duration-500 hover:bg-paper"
            >
              {b.logoPath ? (
                // eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG logos at intrinsic size
                <img
                  src={b.logoPath}
                  alt={b.displayName}
                  width={b.logoSize?.[0]}
                  height={b.logoSize?.[1]}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-w-[82%] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ width: b.logoSize?.[0] }}
                />
              ) : (
                <span className="text-balance text-center text-[clamp(0.95rem,0.85rem+0.35vw,1.15rem)] font-semibold leading-tight tracking-[-0.02em] text-ink/80 transition-colors duration-500 group-hover:text-ink">
                  {b.wallName ?? b.displayName}
                  {b.wallName && (
                    <span className="sr-only"> ({b.displayName})</span>
                  )}
                </span>
              )}
            </li>
          ))}
          <li className="reveal flex aspect-[16/10] bg-ink text-paper">
            <a
              href="/contact#connect"
              data-connect
              className="group flex h-full w-full flex-col justify-between p-4 transition-colors duration-500 hover:bg-lime hover:text-ink"
            >
              <span className="eyebrow text-lime group-hover:text-ink">
                Your brand next?
              </span>
              <span className="flex items-center justify-between font-semibold">
                Connect with me
                <span className="transition-transform group-hover:translate-x-1">
                  <Arrow className="size-4" />
                </span>
              </span>
            </a>
          </li>
        </ul>

        <p className="reveal mt-8 max-w-3xl text-sm text-mute-light">
          {disclosure}
        </p>
      </div>
    </section>
  );
}
