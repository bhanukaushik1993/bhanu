import Link from "next/link";
import { Arrow } from "./Arrow";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost-dark" | "ghost-light" | "ink";
  external?: boolean;
  /** Opens the site-wide "Connect with me" form instead of navigating. */
  connect?: boolean;
  className?: string;
};

const styles = {
  primary: "bg-lime text-ink hover:bg-paper",
  ink: "bg-ink text-paper hover:bg-cobalt",
  "ghost-dark": "border border-paper/30 bg-ink text-paper hover:border-lime hover:text-lime",
  "ghost-light": "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
};

export function Button({ href, children, variant = "primary", external, connect, className = "" }: Props) {
  const cls = `group inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3 text-[0.95rem] font-semibold tracking-tight transition-colors duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="relative inline-flex size-4 overflow-hidden">
        <Arrow
          direction={external ? "up-right" : "right"}
          className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-full"
        />
        <Arrow
          direction={external ? "up-right" : "right"}
          className="absolute size-4 -translate-x-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0"
        />
      </span>
    </>
  );
  if (connect) {
    return (
      <a href="/contact#connect" data-connect className={cls}>
        {inner}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
