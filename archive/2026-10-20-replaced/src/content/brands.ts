import type { BrandEntry } from "./types";

const employer = (displayName: string, description: string): BrandEntry => ({
  displayName,
  relationshipType: "employer",
  description,
  usesLogo: false,
  logoAllowed: false,
  showOnSite: true,
  approvedForPublic: false,
  source: "supplied resume; public approval required",
});

/**
 * Agency-side names come from earlier context, not from a verified list.
 * All are hidden until Bhanu confirms each relationship and public display.
 * Set showOnSite + approvedForPublic to true per brand once confirmed.
 */
const agency = (displayName: string): BrandEntry => ({
  displayName,
  relationshipType: "agency-engagement",
  usesLogo: false,
  logoAllowed: false,
  showOnSite: false,
  approvedForPublic: false,
  source: "prior context; relationship and display not confirmed",
  approvalNotes: "Confirm you personally supported this brand via an agency role, and that naming it is allowed.",
});

export const brands: BrandEntry[] = [
  employer("GrowthTrack Info Tech", "Head of Digital Marketing"),
  employer("Graduate Management Admission Council", "Marketing & Analytics Manager"),
  employer("BML Munjal University", "Deputy Marketing Manager"),
  employer("MyThemeShop", "Digital Marketing Manager"),
  employer("Wipro", "Project Engineer"),
  ...[
    "BITS",
    "VIT",
    "SRM",
    "Manipal University",
    "Apollo Hospitals",
    "Shiv Nadar University",
    "Graphic Era University",
    "Amity University",
    "Virohan",
    "Emversity",
    "Nirma University",
    "Goa Institute of Management",
    "FIIB",
    "Sharda University",
    "MIT WPU Goa",
    "Anant National University",
    "Doon Business School",
    "O.P. Jindal Global University",
    "Vidyashilp University",
  ].map(agency),
];

export const visibleBrands = (type: BrandEntry["relationshipType"]) =>
  brands.filter((b) => b.showOnSite && b.relationshipType === type);
