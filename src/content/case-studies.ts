import type { CaseStudy } from "./types";

const SRC = "source: supplied resume; public approval required";

/**
 * Case studies are written from resume-reported facts only. Where the brief had no
 * detail (dates, baselines, budgets), the copy stays general rather than inventing it.
 * "learned" lines are drafted for Bhanu to rewrite in his own words before launch.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "gmac-organic-growth-and-site-migrations",
    order: 1,
    title: "Growing organic acquisition while protecting two site migrations",
    kicker: "Organic growth",
    summary:
      "SEO improvements across 10,000+ pages and two domain consolidations into mba.com, during a period when monthly organic visitors grew from 180K to 300K.",
    organisation: "Graduate Management Admission Council (GMAC)",
    industry: "Graduate education",
    relationship: "employer",
    role: "Marketing & Analytics Manager",
    period: "July 2021 to December 2025",
    art: "growth",
    context: [
      "mba.com is where prospective business-school candidates research programmes and the GMAT exam. Organic search is one of the main ways those candidates arrive.",
      "Two separate properties, thembatour.com and nmat.org, were being brought into mba.com. Consolidations like this can concentrate authority on one domain, but they can also erase years of search equity if handled carelessly.",
    ],
    accountability: [
      "SEO improvements across a site of more than 10,000 pages.",
      "Search continuity for two migrations involving more than 2,000 URLs.",
      "Measuring and reporting organic performance to stakeholders.",
    ],
    challenge: [
      "Improving a large, established site at scale while two migrations were in progress, so that gains on one side were not lost on the other.",
    ],
    actions: [
      "Treated the migrations as SEO projects from the start: URL mapping, redirects and post-launch monitoring rather than a launch-day checklist.",
      "Prioritised improvements across the wider site so that effort went where it could move organic acquisition, not just page counts.",
      "Kept organic performance visible through ongoing measurement so issues could be caught early.",
    ],
    outcomes: [
      "Monthly organic visitors to mba.com grew from 180K to 300K during my tenure.",
      "Both migrations, covering 2,000+ URLs, were completed with minimal SEO impact.",
    ],
    metrics: [
      {
        value: "180K→300K",
        label: "monthly organic visitors",
        note: "mba.com, during my tenure",
      },
      { value: "10,000+", label: "pages in scope for SEO improvements" },
      { value: "2,000+", label: "URLs migrated across two domains" },
    ],
    learned: [
      "A migration is a search project first and a technology project second.",
      "Scale makes prioritisation the real SEO skill: deciding which pages deserve the effort.",
    ],
    disclosure:
      "Resume-reported. Do not publish proprietary search data, internal screenshots, roadmap or migration details. Confirm GMAC permits naming the domains and the traffic figures.",
    showOnSite: true,
    approvedForPublic: false,
    source: SRC,
  },
  {
    slug: "gmac-measurement-for-executive-decisions",
    order: 2,
    title: "Making marketing performance measurable for executive leadership",
    kicker: "Measurement",
    summary:
      "Attribution and analytics governance, standardised metrics and 50+ BI dashboards for senior stakeholders, cutting reporting from weeks to one or two days.",
    organisation: "Graduate Management Admission Council (GMAC)",
    industry: "Graduate education",
    relationship: "employer",
    role: "Marketing & Analytics Manager",
    period: "July 2021 to December 2025",
    art: "system",
    context: [
      "Marketing teams generate a lot of data, but senior leaders need a small number of trusted measures they can make decisions with.",
      "When reporting takes weeks, the answer often arrives after the decision has already been made.",
    ],
    accountability: [
      "Attribution and analytics governance for marketing.",
      "Standardising the metrics used across reporting.",
      "Building and maintaining BI dashboards used by senior stakeholders.",
    ],
    challenge: [
      "Moving from scattered, slow reporting to a shared set of definitions that people trusted enough to act on.",
    ],
    actions: [
      "Defined consistent metrics so that the same number meant the same thing in every report.",
      "Put governance around attribution and analytics so that changes were deliberate, not accidental.",
      "Built 50+ BI dashboards around the questions stakeholders were actually asking.",
    ],
    outcomes: [
      "50+ dashboards in use by senior stakeholders.",
      "Reporting turnaround reduced from weeks to one or two days.",
    ],
    metrics: [
      { value: "50+", label: "BI dashboards used by senior stakeholders" },
      { value: "1 to 2 days", label: "reporting turnaround, down from weeks" },
    ],
    learned: [
      "Agreeing what a metric means is harder, and more valuable, than building the dashboard.",
      "The best report is the one that arrives before the decision.",
    ],
    disclosure:
      "Resume-reported. Never reproduce internal dashboards or data. Tell the story through decisions enabled, not tool screenshots.",
    showOnSite: true,
    approvedForPublic: false,
    source: SRC,
  },
  {
    slug: "bml-munjal-repositioning-and-digital-growth",
    order: 3,
    title: "Repositioning a young university and growing digital demand",
    kicker: "Brand & growth",
    summary:
      "Contributed to 25% year-over-year growth in MBA and B.Tech applications, 30% traffic growth across 200+ pages and a migration during admissions season.",
    organisation: "BML Munjal University",
    industry: "Higher education",
    relationship: "employer",
    role: "Deputy Marketing Manager",
    period: "February 2018 to July 2021",
    art: "campus",
    context: [
      "In higher education, the admissions season compresses a year of marketing into a few decisive months.",
      "Brand positioning, website experience and search visibility all affect whether a prospective student applies.",
    ],
    accountability: [
      "Digital growth and web presence across 200+ pages.",
      "A site migration carried out during the admissions season.",
      "Contributing to repositioning and to the applicant and student experience.",
    ],
    challenge: [
      "Changing the website during the period when traffic and applications matter most, without losing visibility.",
    ],
    actions: [
      "Planned the migration around the admissions calendar to protect traffic when it mattered most.",
      "Improved content and search performance across more than 200 pages.",
      "Worked with colleagues across the university on positioning and experience.",
    ],
    outcomes: [
      "Contributed to 25% year-over-year growth in MBA and B.Tech applications.",
      "30% traffic growth across 200+ pages.",
      "Site migration during admissions season with minimal traffic loss.",
      "Contributed to a 50% improvement in NPS.",
    ],
    metrics: [
      {
        value: "25%",
        label: "YoY growth in MBA and B.Tech applications",
        note: "contributed to",
      },
      { value: "30%", label: "traffic growth across 200+ pages" },
      { value: "50%", label: "NPS improvement", note: "contributed to" },
    ],
    learned: [
      "Timing is strategy in admissions marketing.",
      "Application growth is a team result; marketing's job is to make every other team's work easier to find.",
    ],
    disclosure:
      "Resume-reported. Check the university's data and creative permissions before publishing. Keep 'contributed to' wording.",
    showOnSite: true,
    approvedForPublic: false,
    source: SRC,
  },
  {
    slug: "gmac-paid-media-and-commercial-outcomes",
    order: 4,
    title: "Paid media tied to conversion and commercial outcomes",
    kicker: "Paid media",
    summary:
      "Paid-media strategies associated with $0.5M incremental revenue and a 22% lower customer acquisition cost.",
    organisation: "Graduate Management Admission Council (GMAC)",
    industry: "Graduate education",
    relationship: "employer",
    role: "Marketing & Analytics Manager",
    period: "July 2021 to December 2025",
    art: "funnel",
    context: [
      "Draft. Needs period, metric definitions and attribution method from Bhanu before it can be published.",
    ],
    accountability: ["Paid-media strategy (scope to be confirmed)."],
    challenge: ["To be written with Bhanu."],
    actions: ["To be written with Bhanu."],
    outcomes: [
      "$0.5M incremental revenue (resume-reported).",
      "22% lower customer acquisition cost (resume-reported).",
    ],
    metrics: [
      { value: "$0.5M", label: "incremental revenue" },
      { value: "22%", label: "lower CAC" },
    ],
    learned: [],
    disclosure:
      "Do not imply revenue is recurring, audited or solely attributable to Bhanu.",
    showOnSite: false,
    approvedForPublic: false,
    source: SRC,
  },
  {
    slug: "mythemeshop-affiliate-growth",
    order: 5,
    title: "Affiliate growth and campaign performance",
    kicker: "Affiliate & campaigns",
    summary:
      "Affiliate network grown from 500 to 2,000+, $224K associated revenue and a Black Friday campaign up 35% year over year.",
    organisation: "MyThemeShop Pte",
    industry: "Software / e-commerce",
    relationship: "employer",
    role: "Digital Marketing Manager",
    period: "August 2016 to January 2018",
    art: "network",
    context: ["Draft. Needs periods and definitions before publication."],
    accountability: [
      "Affiliate programme, campaigns and organic growth (scope to be confirmed).",
    ],
    challenge: ["To be written with Bhanu."],
    actions: ["To be written with Bhanu."],
    outcomes: [
      "Affiliate network expanded from 500 to 2,000+.",
      "$224K revenue associated with the network.",
      "Black Friday campaign: $90K in sales, up 35% YoY.",
      "Organic traffic grew 50% to 50K monthly visitors.",
    ],
    metrics: [
      { value: "500→2,000+", label: "affiliates" },
      { value: "$90K", label: "Black Friday sales, +35% YoY" },
    ],
    learned: [],
    disclosure: "Keep period, definitions and personal contribution clear.",
    showOnSite: false,
    approvedForPublic: false,
    source: SRC,
  },
  {
    slug: "growthtrack-scalable-marketing-operations",
    order: 6,
    title: "Building scalable marketing operations",
    kicker: "Operations",
    summary:
      "Leading a 95+ member team and ₹50Cr+ in performance budgets across 20+ clients with 90% retention.",
    organisation: "GrowthTrack Info Tech",
    industry: "Marketing services",
    relationship: "employer",
    role: "Head of Marketing & Operations",
    period: "April 2026 to present",
    art: "orbit",
    context: [
      "Draft. Current employer: needs explicit permission before any detail is published.",
    ],
    accountability: ["To be confirmed."],
    challenge: ["To be written with Bhanu."],
    actions: ["To be written with Bhanu."],
    outcomes: [
      "Leads a 95+ member team.",
      "₹50Cr+ performance budgets across 20+ clients, 90% retention.",
      "Helped grow company revenue by 50% through better pitch decks and storytelling (company result).",
    ],
    metrics: [{ value: "95+", label: "team members" }],
    learned: [],
    disclosure:
      "Results reflect broader company and team performance. Employer permission required.",
    showOnSite: false,
    approvedForPublic: false,
    source: SRC,
  },
];

export const visibleCaseStudies = caseStudies
  .filter((c) => c.showOnSite)
  .sort((a, b) => a.order - b.order);

export const getCaseStudy = (slug: string) =>
  visibleCaseStudies.find((c) => c.slug === slug);

export const relationshipLabel: Record<CaseStudy["relationship"], string> = {
  employer: "In-house role",
  "agency-engagement": "Agency-side engagement",
  "independent-project": "Independent project",
};
