import Link from "next/link";
import { Logo } from "./Logo";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center ${className}`}>
      <Logo className="h-9 w-auto transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-px md:h-10" />
      <span className="sr-only">bhanu.digital home</span>
    </Link>
  );
}
