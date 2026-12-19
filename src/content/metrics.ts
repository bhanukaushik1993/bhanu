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

const RESUME = "source: Bhanu's resume (2026-12-19); waiting for Bhanu's approval";

/**
 * New wins from the December 2026 resume. All hidden until Bhanu approves each
 * one. To use one, set showOnSite: true and move it into `metrics` above.
 */
export const candidateMetrics: Metric[] = [
  { id: "gt-revenue", value: "50%", label: "growth in yearly agency revenue, from ₹10Cr to ₹15Cr", context: "GrowthTrack · Head of Marketing & Operations", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "gt-clients", value: "₹5Cr", label: "in new business from 8 client wins", context: "GrowthTrack · Head of Marketing & Operations", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "gt-adbudget", value: "₹56Cr+", label: "in yearly ad budgets across 25+ institutions", context: "GrowthTrack · Head of Marketing & Operations", showOnSite: false, approvedForPublic: false, source: RESUME, approvalNotes: "Resume figure; the live site says ₹50Cr+." },
  { id: "gt-team", value: "90+", label: "people in the team I lead, 12 reporting to me", context: "GrowthTrack · Head of Marketing & Operations", showOnSite: false, approvedForPublic: false, source: RESUME, approvalNotes: "Resume figure; the live site says 95+." },
  { id: "gt-ai", value: "₹40L+", label: "saved a year by bringing AI into reporting, audits and creative", context: "GrowthTrack · Head of Marketing & Operations", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "gt-retention", value: "90%", label: "client retention across 25+ accounts", context: "GrowthTrack · Head of Marketing & Operations", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "gmac-gradselect", value: "$0.5M", label: "new revenue and 40K leads in 9 months from GradSelect", context: "GMAC · Marketing & Analytics Manager", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "gmac-cac", value: "22%", label: "lower acquisition cost on GMAT paid media", context: "GMAC · Marketing & Analytics Manager", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "gmac-agency", value: "$200K", label: "a year saved on agency fees", context: "GMAC · Marketing & Analytics Manager", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "gmac-organic", value: "67%", label: "growth in mba.com organic traffic, 180K to 300K+ a month", context: "GMAC · SEO Manager", showOnSite: false, approvedForPublic: false, source: RESUME, approvalNotes: "Suggested replacement for the 16M mba.com number." },
  { id: "bml-apps", value: "25%", label: "more MBA and B.Tech applications after a national rebrand", context: "BML Munjal University · Deputy Marketing Manager", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "bml-ratings", value: "4.2+", label: "review rating, up from under 3.0", context: "BML Munjal University · Deputy Marketing Manager", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "mts-affiliates", value: "$224K", label: "added by growing affiliates from 500 to 2,000+", context: "MyThemeShop · Digital Marketing Manager", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "mts-bf", value: "$210K", label: "in sales from one Black Friday campaign", context: "MyThemeShop · Digital Marketing Manager", showOnSite: false, approvedForPublic: false, source: RESUME },
  { id: "rankmath-50k", value: "50K", label: "first users for Rank Math, from a go-to-market plan I worked on", context: "MyThemeShop · Digital Marketing Manager", showOnSite: false, approvedForPublic: false, source: RESUME, approvalNotes: "Suggested replacement for the 300K+ Rank Math number." },
];
