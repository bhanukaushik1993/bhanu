"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";

const insightTopics = [
  "Case studies",
  "AI tool reviews",
  "Performance marketing",
  "SEO",
  "What's new",
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the menu on route change.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = [
          buttonRef.current,
          ...menuRef.current.querySelectorAll<HTMLElement>("a"),
        ].filter(Boolean) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Article pages sit on white, so the header keeps its solid bar there.
  const solid = scrolled || open || /^\/insights\/./.test(pathname);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        data-solid={/^\/insights\/./.test(pathname) || undefined}
        className={`on-dark fixed inset-x-0 top-0 z-50 text-paper transition-[background-color,backdrop-filter,padding] duration-500 ${
          solid
            ? "bg-ink/85 py-3 backdrop-blur-md"
            : "bg-transparent py-5 md:py-7"
        }`}
      >
        <div className="container-site flex items-center justify-between gap-6">
          <Wordmark className="mr-auto" />

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 hover:text-lime ${
                      isActive(item.href) ? "text-lime" : "text-paper/85"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="ml-3">
                <a
                  href="/contact#connect"
                  data-connect
                  className="rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-lime"
                >
                  Connect with me
                </a>
              </li>
            </ul>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            className="relative z-10 -mr-2 grid size-11 place-items-center rounded-full md:ml-1 md:mr-0 md:border md:border-paper/25 md:hover:border-lime md:hover:text-lime"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3 w-6">
              <span
                className={`absolute left-0 top-0 h-[2px] w-6 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-current transition-all duration-500 ease-[var(--ease-out-expo)] ${
                  open ? "w-6 -translate-y-[5px] -rotate-45" : "w-4"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="on-dark fixed inset-0 z-40 flex min-h-dvh flex-col overflow-y-auto bg-ink pb-10 pt-28 text-paper md:pt-36"
      >
        <div className="container-site grid flex-1 gap-12 md:grid-cols-12">
          <nav aria-label="Menu" className="md:col-span-7">
            <ul className="space-y-1">
              {site.nav.map((item, i) => (
                <li
                  key={item.href}
                  className="enter"
                  style={
                    { "--d": `${0.05 + i * 0.06}s` } as React.CSSProperties
                  }
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex items-baseline justify-between border-b border-line-dark py-4 font-display text-[clamp(2.5rem,1.5rem+3vw,4.5rem)] transition-colors hover:text-lime ${
                      isActive(item.href) ? "text-lime" : ""
                    }`}
                  >
                    {item.label}
                    <span className="eyebrow text-mute-dark">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-10 md:col-span-4 md:col-start-9">
            <div>
              <p className="eyebrow text-mute-dark">Insights</p>
              <p className="mt-3 text-mute-dark">
                Case studies, AI tool reviews, performance marketing and SEO,
                and what&apos;s new.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                {insightTopics.map((t) => (
                  <li key={t}>
                    <Link
                      href="/insights"
                      className="block rounded-full border border-paper/20 px-3 py-1.5 hover:border-lime hover:text-lime"
                    >
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto space-y-3">
              <a
                href="/contact#connect"
                data-connect
                onClick={() => setOpen(false)}
                className="block rounded-full bg-lime px-6 py-4 text-center font-semibold text-ink"
              >
                Connect with me
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full border border-paper/30 px-6 py-4 text-center font-semibold"
              >
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
