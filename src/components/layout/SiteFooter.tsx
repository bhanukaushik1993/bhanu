import Link from "next/link";
import { disclosure, site } from "@/content/site";
import { Arrow } from "@/components/ui/Arrow";
import { Logo } from "./Logo";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark overflow-hidden bg-ink text-paper">
      <div className="container-site pb-10 pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-h3 leading-tight">
              Marketing leadership, analytics and <span className="font-display-italic text-lime">AI-enabled</span>{" "}
              execution.
            </p>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-lg font-semibold text-lime"
            >
              <span className="link-underline">Connect on LinkedIn</span>
              <Arrow direction="up-right" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-7">
            <ul className="space-y-3 text-paper/85">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-3 text-paper/85">
              <li>
                <Link href="/tools" className="link-underline hover:text-paper">
                  Tools & experiments
                </Link>
              </li>
              <li>
                <Link href="/about#career" className="link-underline hover:text-paper">
                  Career
                </Link>
              </li>
              <li>
                <Link href="/site-map" className="link-underline hover:text-paper">
                  Sitemap
                </Link>
              </li>
              <li>
                <a href="/rss.xml" className="link-underline hover:text-paper">
                  RSS
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <Logo className="mt-20 block h-auto w-full text-paper/[0.08] [--logo-accent:rgb(215_255_54/0.3)] select-none md:mt-28" />

        <div className="mt-8 grid gap-6 border-t border-line-dark pt-8 text-sm text-mute-dark md:grid-cols-12">
          <p className="md:col-span-7">{disclosure}</p>
          <p className="md:col-span-4 md:col-start-9 md:text-right">
            © {year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
