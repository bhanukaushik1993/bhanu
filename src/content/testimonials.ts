/**
 * LinkedIn recommendations supplied by Bhanu on 2026-10-20
 * (source-assets/testimonials/, revised cards with profile photos). Quotes are verbatim excerpts; headlines are
 * the shortened versions from the supplied cards. Rendered as real text so
 * they are readable, searchable and accessible.
 */
export type Testimonial = {
  name: string;
  headline: string;
  quote: string;
  /** Profile photo cropped from the supplied card, under /public/testimonials/. */
  photo?: string;
  showOnSite: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Gillespie",
    photo: "/testimonials/sarah-gillespie.webp",
    headline: "Marketing Leader · MarTech Optimization · Ex-Yahoo / Ex-AOL",
    quote:
      "He has a remarkable ability to dig into complex datasets and surface insights that genuinely impacted the business. His dashboards and reports became core tools for the team, especially in managing and optimizing multi-million-dollar marketing budgets.",
    showOnSite: true,
  },
  {
    name: "Bonnie Algera",
    photo: "/testimonials/bonnie-algera.webp",
    headline: "Fractional CDO · Data Strategy · Analytics Transformation",
    quote:
      "Bhanu built and maintained dashboards and reports that were used consistently across the organization, including by senior leadership up to the CEO. He was also instrumental in establishing our Web Analytics Governance framework, which strengthened the way we measure and make decisions.",
    showOnSite: true,
  },
  {
    name: "Marina Rastall",
    photo: "/testimonials/marina-rastall.webp",
    headline: "Content & SEO Strategy Consultant · AI-Driven Search",
    quote:
      "He builds integrated strategies where organic and paid channels reinforce each other. After implementing his recommendations, we saw organic traffic scale by over 40% while simultaneously improving CAC efficiency across paid channels.",
    showOnSite: true,
  },
  {
    name: "Nana Nagane",
    photo: "/testimonials/nana-nagane.webp",
    headline: "TPM & Engineering Operations Leader · Enterprise AI Strategy",
    quote:
      "Bhanu is a strategic thinker, and has exceptional marketing skills, and passion for driving results. Bhanu is an outstanding product marketing professional.",
    showOnSite: true,
  },
  {
    name: "Shivani Seth",
    photo: "/testimonials/shivani-seth.webp",
    headline: "Revenue & Sales Operations · GTM & Data Analytics",
    quote:
      "Bhanu is an excellent SEO professional with a deep understanding of SEO strategies, techniques, and best practices. He possesses a keen eye for identifying relevant keywords, optimizing website content, and building high-quality backlinks.",
    showOnSite: true,
  },
  {
    name: "Maite Salazar",
    photo: "/testimonials/maite-salazar.webp",
    headline: "Global SaaS Marketing Executive · B2B & B2C Growth",
    quote:
      "He is very data driven and analytical in his approach to marketing projects. It is refreshing to see such a deep use of analysis to evaluate the impact and the value of the different marketing programs.",
    showOnSite: true,
  },
];

export const visibleTestimonials = testimonials.filter((t) => t.showOnSite);
