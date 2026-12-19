/**
 * Content model. Every public-facing claim carries approval fields so the owner
 * can hide a brand, metric, photo or case study without touching layout code.
 *
 *  showOnSite        owner's toggle: render this item on the public site
 *  approvedForPublic owner has confirmed the claim / permission (launch gate)
 *  source            where the claim came from
 */
export type Approval = {
  showOnSite: boolean;
  approvedForPublic: boolean;
  source: string;
  approvalNotes?: string;
};

export type Relationship =
  | "employer"
  | "agency-engagement"
  | "independent-project";

export type CareerEntry = Approval & {
  organisation: string;
  role: string;
  start: string; // "May 2015"
  end: string; // "June 2016" | "Present"
  startYear: number;
  /** Earlier roles held at the same organisation, newest first. */
  earlierRoles?: { role: string; start: string; end: string }[];
  summary: string;
  focus: string[];
  link?: string;
};

export type BrandEntry = Approval & {
  slug: string;
  displayName: string;
  /** Shorter label for the logo wall when no logo file is set. */
  wallName?: string;
  relationshipType: Relationship;
  description?: string;
  scope?: string;
  usesLogo: boolean;
  logoAllowed: boolean;
  /** Path under /public, e.g. "/brand-logos/wipro.svg". Shown instead of the name when set. */
  logoPath?: string;
  /** Display size in CSS px, balanced so every logo carries similar visual weight. */
  logoSize?: [width: number, height: number];
};

export type Metric = Approval & {
  id: string;
  value: string;
  label: string;
  context: string; // role + organisation the number belongs to
};

export type CaseMetric = { value: string; label: string; note?: string };

export type CaseStudy = Approval & {
  slug: string;
  order: number;
  title: string;
  kicker: string; // short label, e.g. "Organic growth"
  summary: string;
  organisation: string;
  industry: string;
  relationship: Relationship;
  role: string;
  period: string;
  art: "growth" | "system" | "campus" | "network" | "funnel" | "orbit";
  context: string[];
  accountability: string[];
  challenge: string[];
  actions: string[];
  outcomes: string[];
  metrics: CaseMetric[];
  learned: string[];
  disclosure: string; // internal note, not rendered publicly
};

export type Pathway = {
  id: string;
  audience: "leadership" | "business";
  title: string;
  description: string;
  available: boolean;
};

export type Principle = { title: string; body: string };

export type Credential = {
  title: string;
  issuer: string;
  year: number;
  kind: "degree" | "certification";
};
