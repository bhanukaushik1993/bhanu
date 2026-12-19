import type { CareerEntry, Credential } from "./types";

const RESUME = "Bhanu's resume (supplied 2026-12-19)";

/**
 * Career, newest first. Titles, dates and summaries follow the December 2026
 * resume. Summaries deliberately carry no numbers: every figure lives in
 * metrics.ts behind its own approval flag.
 */
export const career: CareerEntry[] = [
  {
    organisation: "GrowthTrack Info Tech",
    role: "Head of Marketing & Operations",
    start: "April 2026",
    end: "Present",
    startYear: 2026,
    summary:
      "I run marketing and delivery for a growth agency that works with universities and education brands across India, reporting to the CEO. My team covers performance marketing, SEO and AI search, content, social, creative, brand, client servicing and technology.",
    focus: [
      "Marketing leadership",
      "Performance marketing",
      "AI search (AEO, GEO)",
      "AI-enabled operations",
    ],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
    approvalNotes: "Current employer: confirm what can be said publicly.",
  },
  {
    organisation: "Graduate Management Admission Council (GMAC)",
    role: "Marketing & Analytics Manager",
    start: "October 2023",
    end: "December 2025",
    startYear: 2021,
    earlierRoles: [
      { role: "SEO Manager", start: "July 2021", end: "September 2023" },
    ],
    summary:
      "GMAC owns the GMAT exam and mba.com. I looked after GMAT and GradSelect marketing for India and South Asia, rebuilt paid media and landing pages, grew mba.com's organic traffic and set the analytics rules used across six global regions.",
    focus: [
      "Paid media & CAC",
      "SEO & site migrations",
      "Analytics & attribution",
      "CEO and board reporting",
    ],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
  },
  {
    organisation: "BML Munjal University",
    role: "Deputy Marketing Manager",
    start: "September 2019",
    end: "June 2021",
    startYear: 2018,
    earlierRoles: [
      {
        role: "Assistant Marketing Manager",
        start: "February 2018",
        end: "September 2019",
      },
    ],
    summary:
      "I helped take the university from a regional to a national brand, with a new identity and go-to-market plan approved by the board, and turned a fake-review crisis around with a student and alumni advocacy programme.",
    focus: [
      "Brand positioning",
      "Admissions marketing",
      "Reputation management",
      "Web & SEO",
    ],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
  },
  {
    organisation: "MyThemeShop (makers of Rank Math SEO)",
    role: "Digital Marketing Manager",
    start: "August 2016",
    end: "January 2018",
    startYear: 2016,
    summary:
      "My move into digital marketing, at a global SaaS business. I grew the affiliate network, ran the Black Friday campaign and worked with the founders on the go-to-market plan for the Rank Math SEO plugin.",
    focus: ["SaaS growth", "Affiliate partnerships", "Go-to-market", "SEO"],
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
      "I started out in technology, running database operations for enterprise clients. That engineering background is why I measure before I spend.",
    focus: ["Technology", "Data", "Process"],
    showOnSite: true,
    approvedForPublic: false,
    source: RESUME,
  },
];

export const visibleCareer = career.filter((c) => c.showOnSite);

/** Education and certifications, as listed on the resume. */
export const credentials: Credential[] = [
  { title: "AI Generalist Fellowship (6 months)", issuer: "OutSkill", year: 2026, kind: "certification" },
  { title: "Design Thinking", issuer: "IIM Bangalore", year: 2024, kind: "certification" },
  { title: "Product Management Accelerator", issuer: "GrowthSchool", year: 2024, kind: "certification" },
  { title: "Performance Marketing Mentorship", issuer: "GrowthSchool", year: 2023, kind: "certification" },
  { title: "B.Tech, Computer Science", issuer: "Amity University, Jaipur", year: 2015, kind: "degree" },
];
