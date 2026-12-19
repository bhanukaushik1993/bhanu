"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type Conn = { saveData?: boolean; effectiveType?: string };

/**
 * Hero animation. The poster is the server-rendered LCP image; the silent loop is
 * only requested after the page has loaded, and never on Save-Data, 2G or when the
 * visitor prefers reduced motion. It pauses whenever it scrolls out of view.
 */
export function HeroVideo({ poster }: { poster: StaticImageData }) {
  const loopRef = useRef<HTMLVideoElement>(null);
  const reelRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const v = loopRef.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    if (conn?.saveData || /2g/.test(conn?.effectiveType ?? "")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | undefined;
    const start = () => {
      setSmall(matchMedia("(max-width: 767px)").matches);
      setEnabled(true);
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !v.dataset.userPaused) v.play().catch(() => {});
        else v.pause();
      });
      io.observe(v);
    };
    const idle = () =>
      "requestIdleCallback" in window
        ? requestIdleCallback(start, { timeout: 2500 })
        : setTimeout(start, 1200);
    if (document.readyState === "complete") idle();
    else addEventListener("load", idle, { once: true });
    return () => {
      removeEventListener("load", idle);
      io?.disconnect();
    };
  }, []);

  const togglePause = () => {
    const v = loopRef.current;
    if (!v) return;
    if (v.paused) {
      delete v.dataset.userPaused;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.dataset.userPaused = "1";
      v.pause();
      setPaused(true);
    }
  };

  const openReel = () => {
    loopRef.current?.pause();
    dialogRef.current?.showModal();
    reelRef.current?.play().catch(() => {});
  };
  const onReelClose = () => {
    reelRef.current?.pause();
    if (enabled && !loopRef.current?.dataset.userPaused)
      loopRef.current?.play().catch(() => {});
  };

  return (
    <div className="relative h-full w-full">
      <div className="hero-video absolute inset-0 overflow-hidden bg-ink">
        <Image
          src={poster}
          alt=""
          quality={70}
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <video
          ref={loopRef}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
        >
          {enabled && (
            <>
              {small ? (
                <>
                  <source
                    src="/media/2026-12-19-career-film-v2-480.webm"
                    type='video/webm; codecs="av01.0.04M.08"'
                  />
                  <source src="/media/2026-12-19-career-film-v2-480.mp4" type="video/mp4" />
                </>
              ) : (
                <>
                  <source
                    src="/media/2026-12-19-career-film-v2-720.webm"
                    type='video/webm; codecs="av01.0.05M.08"'
                  />
                  <source src="/media/2026-12-19-career-film-v2-720.mp4" type="video/mp4" />
                </>
              )}
            </>
          )}
        </video>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-end gap-3 bg-gradient-to-t from-ink/80 to-transparent p-3 text-xs text-paper sm:text-sm md:p-8">
        <button
          type="button"
          onClick={openReel}
          className="group inline-flex items-center gap-2.5 rounded-full border border-paper/25 py-2 pl-2 pr-4 font-semibold transition-colors hover:border-lime hover:text-lime"
        >
          <span
            aria-hidden
            className="grid size-7 place-items-center rounded-full bg-lime text-ink"
          >
            <svg
              viewBox="0 0 12 12"
              className="ml-0.5 size-3"
              fill="currentColor"
            >
              <path d="M2 1l9 5-9 5z" />
            </svg>
          </span>
          Watch with sound
        </button>
        {playing && (
          <button
            type="button"
            onClick={togglePause}
            className="hidden rounded-full px-3 py-2 text-mute-dark transition-colors hover:text-paper sm:inline-flex"
          >
            {paused ? "Play animation" : "Pause animation"}
          </button>
        )}
      </div>

      <dialog
        ref={dialogRef}
        onClose={onReelClose}
        aria-label="bhanu.digital showreel"
        className="m-auto w-[min(92vw,72rem)] bg-transparent p-0 backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      >
        <form method="dialog" className="flex justify-end pb-3">
          <button className="rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-lime">
            Close
          </button>
        </form>
        <video
          ref={reelRef}
          controls
          playsInline
          preload="none"
          poster={poster.src}
          className="aspect-video w-full bg-ink"
          src="/media/2026-12-19-career-film-v2-sound-720.mp4"
        />
      </dialog>
    </div>
  );
}
