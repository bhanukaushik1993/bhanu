/**
 * Work section (case studies). Hidden for now at Bhanu's request (2026-10-20):
 * no nav link, no pages, not in the sitemap. Set to true to bring it back.
 */
export const showWork = false;

export const site = {
  name: "Bhanu Pratap Kaushik",
  shortName: "Bhanu Kaushik",
  domain: "bhanu.digital",
  url: "https://bhanu.digital",
  headline: "I turn marketing into measurable business growth.",
  subheadline:
    "I help marketing teams spend smarter, measure what matters and use AI sensibly, so the work shows up in the numbers your business cares about.",
  description:
    "Bhanu Pratap Kaushik is a marketing leader who helps teams grow through clear strategy, honest measurement and practical use of AI.",
  disciplines: [
    "Growth Strategy",
    "Marketing Analytics",
    "AI-enabled Operations",
    "Performance & Revenue",
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/bhanupratapkaushik/",
  },
  /** Not configured yet. Leave null until a real inbox exists; never invent one. */
  email: null as string | null,
  /** Public resume asset. Leave null until an approved PDF is placed in /public. */
  resumeUrl: null as string | null,
  nav: [
    ...(showWork ? [{ href: "/work", label: "Work" }] : []),
    { href: "/about", label: "About" },
    { href: "/insights", label: "Insights" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const disclosure =
  "Brands shown are organisations I have worked for, or worked with through employer and agency roles. Results described reflect my contribution within those teams. Names, logos and trademarks belong to their respective owners; their appearance does not imply endorsement.";

/** Show working titles of draft articles as "In progress" while nothing is published. */
export const insightsConfig = {
  showUpcomingTitles: true,
  /** Shows the clearly labelled sample article. Turn off before launch. */
  showSamples: true,
};
