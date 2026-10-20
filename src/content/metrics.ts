import type { Metric } from "./types";

const SRC = "source: supplied by Bhanu (2026-10-20); public approval required";

/** Homepage proof strip. Each number keeps its own role context; never combine them. */
export const metrics: Metric[] = [
  {
    id: "team",
    value: "95+",
    label: "people in the team I lead today",
    context: "GrowthTrack Info Tech · current role",
    showOnSite: true,
    approvedForPublic: false,
    source: SRC,
    approvalNotes: "Current employer: confirm permission to publish.",
  },
  {
    id: "adspend",
    value: "₹50Cr+",
    label: "in ad spend I've managed",
    context: "GrowthTrack Info Tech · current role",
    showOnSite: true,
    approvedForPublic: false,
    source: SRC,
    approvalNotes:
      "Current employer and client budgets: confirm confidentiality position.",
  },
  {
    id: "mbacom",
    value: "16M",
    label: "visitors to mba.com as I helped scale its traffic",
    context: "GMAC · Marketing & Analytics Manager",
    showOnSite: true,
    approvedForPublic: false,
    source: SRC,
    approvalNotes:
      "Confirm the period this 16M covers and that GMAC is fine with it being shared.",
  },
  {
    id: "rankmath",
    value: "300K+",
    label: "people using Rank Math in its first year, now the No. 1 SEO plugin",
    context: "Rank Math · worked closely on the launch",
    showOnSite: true,
    approvedForPublic: false,
    source: SRC,
    approvalNotes:
      "Confirm the No. 1 claim wording (e.g. WordPress SEO plugin) before launch.",
  },
];

export const visibleMetrics = metrics.filter((m) => m.showOnSite);
