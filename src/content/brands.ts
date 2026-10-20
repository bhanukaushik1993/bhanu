import type { BrandEntry } from "./types";

/**
 * Brands Bhanu has worked with, in-house or through agency roles. List supplied
 * by Bhanu on 2026-10-20 (Brand_Logo_Download_Hub.zip), who asked for all of
 * them to be shown, logos included.
 *
 * Logos: Bhanu supplied 17 originals (source-assets/brand-logos/originals/); the other
 * six were downloaded from official sites (source-assets/brand-logos/, see the manifest). They
 * are converted to one-colour WebP files in public/brand-logos/ so the wall reads
 * as a set. Brands without a file show their name in type.
 */
const SOURCE = "Bhanu's brand list, 2026-10-20";

type Input = [
  slug: string,
  displayName: string,
  relationship: BrandEntry["relationshipType"],
  extra?: Partial<BrandEntry>,
];

const list: Input[] = [
  ["wipro", "Wipro", "employer"],
  [
    "gmac",
    "Graduate Management Admission Council",
    "employer",
    {
      wallName: "GMAC",
      approvalNotes:
        "GMAC's trademark page asks for a licence request before using its logos.",
    },
  ],
  [
    "nmat",
    "NMAT by GMAC",
    "employer",
    { approvalNotes: "NMAT is a GMAC trademark; same licence note as GMAC." },
  ],
  [
    "rank-math",
    "Rank Math",
    "employer",
    { approvalNotes: "Grouped as in-house (a MyThemeShop product). Confirm." },
  ],
  ["mythemeshop", "MyThemeShop", "employer"],
  ["bml-munjal-university", "BML Munjal University", "employer"],
  [
    "growthtrack",
    "GrowthTrack Info Tech",
    "employer",
    { wallName: "GrowthTrack" },
  ],
  ["shiv-nadar-university", "Shiv Nadar University", "agency-engagement"],
  ["mahindra-university", "Mahindra University", "agency-engagement"],
  [
    "srm-university-ap",
    "SRM University-AP",
    "agency-engagement",
    { wallName: "SRM University AP" },
  ],
  ["woxsen-university", "Woxsen University", "agency-engagement"],
  [
    "nirma-institute-of-management",
    "Nirma University, Institute of Management",
    "agency-engagement",
    { wallName: "Nirma Institute of Management" },
  ],
  [
    "nirma-institute-of-law",
    "Nirma University, Institute of Law",
    "agency-engagement",
    { wallName: "Nirma Institute of Law" },
  ],
  ["mdi-murshidabad", "MDI Murshidabad", "agency-engagement"],
  ["sharda-university", "Sharda University", "agency-engagement"],
  ["dit-university", "DIT University", "agency-engagement"],
  ["doon-business-school", "Doon Business School", "agency-engagement"],
  ["ims-ghaziabad", "IMS Ghaziabad", "agency-engagement"],
  ["navrachana-university", "Navrachana University", "agency-engagement"],
  [
    "ramaiah-university",
    "Ramaiah University of Applied Sciences",
    "agency-engagement",
    { wallName: "Ramaiah University" },
  ],
  [
    "wpu-goa",
    "WPU GŌA",
    "agency-engagement",
    { approvalNotes: "WPU GŌA (Goa), not MIT-WPU Pune." },
  ],
  [
    "iihs",
    "Indian Institute for Human Settlements",
    "agency-engagement",
    {
      wallName: "IIHS",
      approvalNotes:
        "IIHS terms say its name and logo need prior written permission.",
    },
  ],
  [
    "fiib",
    "Fortune Institute of International Business",
    "agency-engagement",
    { wallName: "FIIB" },
  ],
];

/** Display sizes for the converted logos (generated alongside the WebP files). */
const logoSizes: Record<string, [number, number]> = {
  growthtrack: [147, 35],
  iihs: [82, 64],
  "ims-ghaziabad": [115, 45],
  "mdi-murshidabad": [149, 35],
  "nirma-institute-of-law": [116, 45],
  "nirma-institute-of-management": [116, 45],
  "bml-munjal-university": [117, 44],
  "dit-university": [83, 63],
  "doon-business-school": [110, 47],
  fiib: [117, 45],
  gmac: [144, 36],
  "mahindra-university": [141, 37],
  mythemeshop: [150, 28],
  "navrachana-university": [142, 37],
  nmat: [145, 36],
  "ramaiah-university": [129, 40],
  "rank-math": [150, 24],
  "sharda-university": [128, 41],
  "shiv-nadar-university": [123, 42],
  "srm-university-ap": [120, 43],
  wipro: [114, 46],
  "woxsen-university": [104, 50],
  "wpu-goa": [148, 35],
};

export const brands: BrandEntry[] = list.map(
  ([slug, displayName, relationshipType, extra]) => ({
    slug,
    displayName,
    relationshipType,
    usesLogo: true,
    logoAllowed: true,
    showOnSite: true,
    approvedForPublic: true,
    source: SOURCE,
    ...(logoSizes[slug]
      ? { logoPath: `/brand-logos/${slug}.webp`, logoSize: logoSizes[slug] }
      : {}),
    ...extra,
  }),
);

export const visibleBrands = (type?: BrandEntry["relationshipType"]) =>
  brands.filter((b) => b.showOnSite && (!type || b.relationshipType === type));
