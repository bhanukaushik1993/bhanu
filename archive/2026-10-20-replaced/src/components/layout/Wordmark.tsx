import Link from "next/link";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`}>
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-full bg-lime font-display text-[1.15rem] leading-none text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-12deg]"
      >
        BK
      </span>
      <span className="text-[0.82rem] font-bold uppercase tracking-[0.18em]">
        Bhanu<span className="text-lime">.</span>digital
      </span>
      <span className="sr-only"> home</span>
    </Link>
  );
}
