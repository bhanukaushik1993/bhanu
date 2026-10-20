import type { Pathway } from "./types";

/** Edit freely. Set available: false to hide an offer without touching layout code. */
export const pathways: Pathway[] = [
  {
    id: "leadership",
    audience: "leadership",
    title: "Executive leadership opportunities",
    description:
      "Senior marketing roles where you need someone to set the strategy, prove the results and grow the team.",
    available: true,
  },
  {
    id: "advisory",
    audience: "business",
    title: "Growth strategy & marketing advisory",
    description:
      "An honest look at where your growth is coming from, where it's leaking, and what I'd do next.",
    available: true,
  },
  {
    id: "measurement",
    audience: "business",
    title: "Marketing measurement & analytics",
    description:
      "Numbers, attribution and reports your leadership team will actually trust and use.",
    available: true,
  },
  {
    id: "ai-ops",
    audience: "business",
    title: "AI-enabled marketing operations",
    description:
      "Simple AI workflows that give your marketing team real hours back, without cutting corners.",
    available: true,
  },
  {
    id: "projects",
    audience: "business",
    title: "Selected project-based engagements",
    description:
      "Short, focused projects where an extra pair of experienced hands can make a clear difference.",
    available: true,
  },
];

export const visiblePathways = pathways.filter((p) => p.available);
