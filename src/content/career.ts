import type { CareerEntry } from "./types";

const RESUME =
  "Career details as written in the build brief (resume PDF not supplied)";

export const career: CareerEntry[] = [
  {
    organisation: "GrowthTrack Info Tech",
    role: "Head of Digital Marketing",
    start: "April 2026",
    end: "Present",
    startYear: 2026,
    summary:
      "Leading digital marketing across cross-functional teams, performance budgets and client growth programmes, with a focus on scalable operations and AI-enabled execution.",
    focus: [
      "Marketing leadership",
      "Performance marketing",
      "Team operations",
      "AI-enabled workflows",
    ],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
    approvalNotes: "Current employer: confirm what can be said publicly.",
  },
  {
    organisation: "Graduate Management Admission Council (GMAC)",
    role: "Marketing & Analytics Manager",
    start: "July 2021",
    end: "December 2025",
    startYear: 2021,
    summary:
      "Built marketing analytics, paid media, SEO and executive reporting capability, connecting campaign activity to decisions senior stakeholders could act on.",
    focus: [
      "Attribution & analytics",
      "SEO & site migrations",
      "Paid media",
      "Executive reporting",
    ],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
  },
  {
    organisation: "BML Munjal University",
    role: "Deputy Marketing Manager",
    start: "February 2018",
    end: "July 2021",
    startYear: 2018,
    summary:
      "Worked on brand repositioning and digital growth for a higher-education brand, across admissions campaigns, web and search.",
    focus: [
      "Brand positioning",
      "Admissions marketing",
      "Web & SEO",
      "Student experience",
    ],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
  },
  {
    organisation: "MyThemeShop Pte",
    role: "Digital Marketing Manager",
    start: "August 2016",
    end: "January 2018",
    startYear: 2016,
    summary:
      "Moved into digital marketing: SEO, affiliate partnerships and campaign performance for a WordPress themes and plugins business.",
    focus: ["SEO", "Affiliate growth", "Campaigns", "E-commerce"],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
  },
  {
    organisation: "Wipro Limited",
    role: "Project Engineer",
    start: "May 2015",
    end: "June 2016",
    startYear: 2015,
    summary:
      "I started out in technology. That engineering background still shapes how I think about systems, data and process.",
    focus: ["Technology", "Delivery", "Process"],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
  },
];

export const visibleCareer = career.filter((c) => c.showOnSite);
