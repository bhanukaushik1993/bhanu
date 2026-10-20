import type { CaseStudy } from "@/content/types";

/**
 * Abstract, lightweight SVG compositions for case-study covers. Deliberately
 * not dashboards or data: no confidential material, no invented charts.
 */
export function CaseArt({ variant, className = "" }: { variant: CaseStudy["art"]; className?: string }) {
  return (
    <svg viewBox="0 0 800 600" aria-hidden className={`block h-full w-full ${className}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`dots-${variant}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="1.6" fill="#f2efe6" fillOpacity="0.09" />
        </pattern>
      </defs>
      <rect width="800" height="600" fill="#1a1d24" />
      <rect width="800" height="600" fill={`url(#dots-${variant})`} />
      {variant === "growth" && (
        <g fill="none">
          <rect x="70" y="380" width="70" height="70" stroke="#f2efe6" strokeOpacity="0.45" />
          <rect x="70" y="470" width="70" height="70" stroke="#f2efe6" strokeOpacity="0.45" />
          <path d="M140 415 C 220 415, 220 470, 290 470 M140 505 C 220 505, 220 470, 290 470" stroke="#4169ff" strokeWidth="2" />
          <rect x="290" y="400" width="140" height="140" fill="#4169ff" fillOpacity="0.2" stroke="#4169ff" strokeWidth="2" />
          <path d="M430 470 L 520 400 L 580 420 L 650 300 L 700 250 L 760 150" stroke="#d7ff36" strokeWidth="5" strokeLinejoin="round" />
          <circle cx="760" cy="150" r="10" fill="#d7ff36" />
          <circle cx="760" cy="150" r="28" stroke="#d7ff36" strokeOpacity="0.4" />
        </g>
      )}
      {variant === "system" && (
        <g fill="none">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}${c}`}
                x={70 + c * 110}
                y={90 + r * 110}
                width="90"
                height="90"
                stroke="#f2efe6"
                strokeOpacity={0.18 + ((r + c) % 3) * 0.12}
                fill={(r + c) % 4 === 0 ? "#4169ff" : "none"}
                fillOpacity="0.25"
              />
            )),
          )}
          {[135, 245, 355, 465].map((y) => (
            <path key={y} d={`M380 ${y} C 470 ${y}, 500 300, 590 300`} stroke="#4169ff" strokeOpacity="0.8" strokeWidth="1.5" />
          ))}
          <circle cx="640" cy="300" r="52" fill="#d7ff36" />
          <circle cx="640" cy="300" r="90" stroke="#d7ff36" strokeOpacity="0.35" />
          <circle cx="640" cy="300" r="130" stroke="#d7ff36" strokeOpacity="0.15" />
        </g>
      )}
      {variant === "campus" && (
        <g fill="none">
          {[60, 110, 160, 210, 260].map((r, i) => (
            <circle
              key={r}
              cx="400"
              cy="560"
              r={r * 1.6}
              stroke={i === 3 ? "#d7ff36" : "#f2efe6"}
              strokeOpacity={i === 3 ? 1 : 0.2}
              strokeWidth={i === 3 ? 4 : 1.5}
            />
          ))}
          <path d="M400 560 L 400 120" stroke="#4169ff" strokeWidth="2" />
          <circle cx="400" cy="120" r="9" fill="#4169ff" />
          <circle cx="139" cy="370" r="9" fill="#d7ff36" />
          <circle cx="661" cy="370" r="9" fill="#d7ff36" />
          <circle cx="400" cy="224" r="9" fill="#d7ff36" />
        </g>
      )}
      {(variant === "network" || variant === "funnel" || variant === "orbit") && (
        <g fill="none">
          <circle cx="400" cy="300" r="160" stroke="#f2efe6" strokeOpacity="0.2" />
          <circle cx="400" cy="300" r="80" stroke="#4169ff" strokeWidth="2" />
          <circle cx="400" cy="300" r="22" fill="#d7ff36" />
        </g>
      )}
    </svg>
  );
}
