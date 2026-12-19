"use client";

import { useRef, useState } from "react";
import { visibleVideos, type VideoEntry } from "@/content/videos";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Arrow } from "@/components/ui/Arrow";
import { site } from "@/content/site";

const shape: Record<VideoEntry["aspect"], string> = {
  portrait: "aspect-[9/16] w-[min(72vw,19rem)]",
  square: "aspect-square w-[min(80vw,24rem)]",
  landscape: "aspect-video w-[min(86vw,34rem)]",
};

/** "Watch" strip: LinkedIn videos. Hover previews muted; click plays with sound. */
export function VideoStrip() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<VideoEntry | null>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  if (!visibleVideos.length) return null;

  const open = (v: VideoEntry) => {
    setActive(v);
    dialogRef.current?.showModal();
    requestAnimationFrame(() => playerRef.current?.play().catch(() => {}));
  };
  // Start a hover preview only once the pointer rests on a card, so cards the
  // cursor merely passes over while the page scrolls don't start decoding video.
  const preview = (el: HTMLVideoElement, on: boolean) => {
    window.clearTimeout(hoverTimer.current);
    if (!on) {
      el.pause();
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hoverTimer.current = window.setTimeout(() => {
      el.preload = "auto";
      el.play().catch(() => {});
    }, 180);
  };

  return (
    <section
      className="on-dark overflow-hidden bg-ink pb-20 pt-4 text-paper md:pb-28"
      aria-labelledby="watch-title"
    >
      <div className="container-site grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel index="01" tone="dark">
            Watch
          </SectionLabel>
          <h2 id="watch-title" className="mt-6 font-display text-h3 md:text-h2">
            Perspectives on marketing, growth <em className="text-lime">and AI</em>
          </h2>
        </div>
        <p className="text-lede text-mute-dark md:col-span-5">
          Short takes from my LinkedIn on what is working in marketing right
          now, each under three minutes.{" "}
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-paper"
          >
            Follow me there
          </a>
          .
        </p>
      </div>

      <ul
        className="video-rail mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1rem,calc((100vw-var(--container-site))/2+clamp(1rem,0.4rem+3vw,3rem)))] scroll-px-[max(1rem,calc((100vw-var(--container-site))/2+clamp(1rem,0.4rem+3vw,3rem)))] pb-6"
      >
        {visibleVideos.map((v) => (
          <li key={v.id} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => open(v)}
              onMouseEnter={(e) => preview(e.currentTarget.querySelector("video")!, true)}
              onMouseLeave={(e) => preview(e.currentTarget.querySelector("video")!, false)}
              className={`group relative block overflow-hidden rounded-2xl bg-ink-2 text-left ${shape[v.aspect]}`}
              aria-label={`Play video: ${v.title}`}
            >
              <video
                src={v.preview ?? v.src}
                poster={v.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden
                tabIndex={-1}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="absolute left-4 top-4 grid size-12 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:scale-110">
                <svg viewBox="0 0 12 12" className="ml-0.5 size-4" fill="currentColor" aria-hidden>
                  <path d="M2 1l9 5-9 5z" />
                </svg>
              </span>
              {v.duration && (
                <span className="absolute right-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-semibold tabular-nums">
                  {v.duration}
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 p-5">
                {v.sample && (
                  <span className="eyebrow mb-2 block text-lime">Sample</span>
                )}
                <span className="block text-lg font-semibold leading-snug">{v.title}</span>
                <span className="mt-1 block text-sm text-paper/75">{v.blurb}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => playerRef.current?.pause()}
        aria-label={active ? active.title : "Video"}
        className="m-auto w-[min(92vw,30rem)] bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      >
        <form method="dialog" className="flex items-center justify-end gap-3 pb-3">
          {active?.linkedinUrl && (
            <a
              href={active.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-4 py-2 text-sm font-semibold text-paper hover:border-lime hover:text-lime"
            >
              View on LinkedIn <Arrow className="size-3.5" />
            </a>
          )}
          <button className="rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-lime">
            Close
          </button>
        </form>
        {active && (
          <video
            ref={playerRef}
            key={active.id}
            src={active.src}
            poster={active.poster}
            controls
            playsInline
            className="mx-auto max-h-[80vh] w-auto max-w-full rounded-xl bg-ink"
          >
            {active.captions && (
              <track kind="captions" src={active.captions} srcLang="en" label="English" />
            )}
          </video>
        )}
      </dialog>
    </section>
  );
}
