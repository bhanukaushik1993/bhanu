import { visibleBrands } from "@/content/brands";
import { visibleCareer } from "@/content/career";
import { disclosure } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function BrandExperience() {
  const inHouse = visibleBrands("employer");
  const agency = visibleBrands("agency-engagement");
  const yearsFor = (name: string) => {
    const c = visibleCareer.find((e) => e.organisation.startsWith(name) || name.startsWith(e.organisation.split(" (")[0]));
    return c ? `${c.start.split(" ")[1]}–${c.end === "Present" ? "now" : c.end.split(" ")[1]}` : "";
  };

  return (
    <section className="bg-paper-2 py-24 md:py-36" aria-labelledby="brands-title">
      <div className="container-site grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index="02" className="reveal">
            Experience
          </SectionLabel>
          <h2 id="brands-title" className="reveal mt-8 font-display text-h2">
            Selected Brand Experience
          </h2>
          <p className="reveal mt-6 text-lede text-mute-light">
            Throughout my professional journey, I&apos;ve contributed to marketing strategy, digital growth and campaign
            execution across brands in education, technology and other sectors—through both in-house leadership roles and
            agency engagements.
          </p>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <h3 className="eyebrow reveal flex items-center justify-between border-b border-ink pb-3">
            <span>In-house experience</span>
            <span className="hidden text-mute-light sm:inline">Organisations I was employed by</span>
          </h3>
          <ul>
            {inHouse.map((b) => (
              <li key={b.displayName} className="reveal group border-b border-line-light">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-6 transition-[padding] duration-500 ease-[var(--ease-out-expo)] md:group-hover:pl-4">
                  <span className="font-display text-[clamp(1.8rem,1.3rem+1.8vw,3rem)] leading-tight">
                    <span className="bg-[linear-gradient(var(--color-lime),var(--color-lime))] bg-[length:0%_40%] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_40%]">
                      {b.displayName}
                    </span>
                  </span>
                  <span className="flex gap-4 text-sm text-mute-light">
                    <span>{b.description}</span>
                    <span className="tabular-nums">{yearsFor(b.displayName)}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {agency.length > 0 && (
            <>
              <h3 className="eyebrow reveal mt-16 flex items-center justify-between border-b border-ink pb-3">
                <span>Agency-side experience</span>
                <span className="hidden text-mute-light sm:inline">Brands supported through agency roles</span>
              </h3>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-display text-2xl">
                {agency.map((b) => (
                  <li key={b.displayName} className="reveal">
                    {b.displayName}
                  </li>
                ))}
              </ul>
            </>
          )}

          <p className="reveal mt-10 border-l-2 border-ink/20 pl-4 text-sm text-mute-light">{disclosure}</p>
        </div>
      </div>
    </section>
  );
}
