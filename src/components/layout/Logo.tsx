/**
 * Brand lockup from the 2026-10-20 asset pack. The wordmark is outlined
 * (EB Garamond) into public/brand/logo.svg, so no extra font is downloaded.
 * Colour follows `currentColor`; the dot stays acid lime.
 */
const SPRITE = "/brand/logo.svg";

export function Logo({ className = "", variant = "logo" }: { className?: string; variant?: "logo" | "mark" }) {
  const [w, h] = variant === "logo" ? [704, 184] : [92, 122];
  return (
    <svg aria-hidden viewBox={`0 0 ${w} ${h}`} width={w} height={h} className={className} fill="currentColor" focusable="false">
      <use href={`${SPRITE}#${variant}`} />
    </svg>
  );
}
