import { Arrow } from "./Arrow";

/** Renders "180K→300K" with an SVG arrow (the display font has no arrow glyph). */
export function MetricValue({ value, className = "" }: { value: string; className?: string }) {
  const parts = value.split("→");
  if (parts.length === 1) return <span className={className}>{value}</span>;
  return (
    <span className={`inline-flex items-center gap-[0.12em] text-[0.75em] ${className}`}>
      <span>{parts[0]}</span>
      <Arrow className="size-[0.55em] shrink-0 opacity-70" />
      <span className="sr-only">to</span>
      <span>{parts[1]}</span>
    </span>
  );
}
