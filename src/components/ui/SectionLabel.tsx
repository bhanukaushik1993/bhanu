type Props = { index?: string; children: React.ReactNode; tone?: "dark" | "light"; className?: string };

/** Small numbered metadata label used above section headings. */
export function SectionLabel({ index, children, tone = "light", className = "" }: Props) {
  return (
    <p
      className={`eyebrow flex items-center gap-3 ${tone === "dark" ? "text-mute-dark" : "text-mute-light"} ${className}`}
    >
      {index && <span className={tone === "dark" ? "text-lime" : "text-ink"}>{index}</span>}
      <span aria-hidden className={`h-px w-8 ${tone === "dark" ? "bg-paper/30" : "bg-ink/30"}`} />
      <span>{children}</span>
    </p>
  );
}
