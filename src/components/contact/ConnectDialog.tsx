"use client";

import { useEffect, useRef } from "react";
import { LeadForm } from "./LeadForm";

/**
 * One site-wide "Connect with me" dialog. Any link marked `data-connect`
 * opens it; without JavaScript those links simply go to /contact#connect.
 */
export function ConnectDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.("[data-connect]");
      if (!a || !ref.current) return;
      e.preventDefault();
      ref.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <dialog
      ref={ref}
      id="connect-dialog"
      aria-labelledby="connect-title"
      className="m-auto max-h-[92dvh] w-[min(94vw,46rem)] overflow-y-auto bg-paper p-0 text-ink backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="p-6 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-mute-light">Connect with me</p>
            <h2 id="connect-title" className="mt-3 font-display text-h3">
              Let&apos;s talk about what you&apos;re <em>building</em>.
            </h2>
          </div>
          <form method="dialog">
            <button className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/25 hover:bg-ink hover:text-paper">
              <span className="sr-only">Close</span>
              <span aria-hidden className="text-xl leading-none">×</span>
            </button>
          </form>
        </div>
        <div className="mt-8">
          <LeadForm idPrefix="dlg" />
        </div>
      </div>
    </dialog>
  );
}
