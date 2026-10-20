import type { StaticImageData } from "next/image";
import portrait from "@/assets/photos/portrait.jpg";
import stageTalk from "@/assets/photos/stage-talk.jpg";
import metaEvent from "@/assets/photos/meta-event.jpg";
import innerCircle from "@/assets/photos/inner-circle.jpg";
import gmacPlaque from "@/assets/photos/gmac-plaque.jpg";
import groupAuditorium from "@/assets/photos/group-auditorium.jpg";
import teamOutside from "@/assets/photos/team-outside-venue.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Only factual context. Leave empty rather than guess. */
  caption?: string;
  position?: string; // object-position focal point
  showOnSite: boolean;
  consentNeeded: boolean; // other identifiable people in frame
  approvedForPublic: boolean;
  notes?: string;
};

const photoData = {
  portrait: {
    src: portrait,
    alt: "Bhanu Pratap Kaushik in a navy blazer and white shirt, smiling",
    position: "50% 0%",
    showOnSite: true,
    consentNeeded: false,
    approvedForPublic: false,
    notes:
      "Owner portrait (IMG_2323). Confirm photographer credit if required.",
  },
  stageTalk: {
    src: stageTalk,
    alt: "Bhanu speaking on stage with a microphone in front of a large screen about the GMAT exam",
    caption: "Presenting a GMAT information session, February 2023.",
    position: "35% 40%",
    showOnSite: true,
    consentNeeded: false,
    approvedForPublic: false,
    notes:
      "Date taken from the file name (PHOTO-2023-02-09). Confirm event context and date.",
  },
  metaEvent: {
    src: metaEvent,
    alt: "Bhanu standing on a stage in front of a screen showing the Meta logo",
    caption: "At a Meta event.",
    position: "60% 50%",
    showOnSite: true,
    consentNeeded: false,
    approvedForPublic: false,
    notes:
      "Event photo only; not evidence of partnership. Confirm the event name if you want it captioned.",
  },
  innerCircle: {
    src: innerCircle,
    alt: "Bhanu seated in a small group discussion, gesturing as he speaks",
    caption: "Inner Circle meet.",
    position: "60% 50%",
    showOnSite: true,
    consentNeeded: true,
    approvedForPublic: false,
    notes:
      "Other identifiable people: get consent before launch, or set showOnSite false.",
  },
  gmacPlaque: {
    src: gmacPlaque,
    alt: "A star-shaped recognition plaque engraved with Bhanu Kaushik's name",
    caption: "Recognition for building SEO capabilities, 2023.",
    showOnSite: false,
    consentNeeded: false,
    approvedForPublic: false,
    notes: "Hidden. Confirm the award context and that it can be shown.",
  },
  groupAuditorium: {
    src: groupAuditorium,
    alt: "A group of around sixteen people standing on an auditorium stage",
    showOnSite: false,
    consentNeeded: true,
    approvedForPublic: false,
    notes: "Hidden. Third parties; confirm event and consent.",
  },
  teamOutside: {
    src: teamOutside,
    alt: "Seven colleagues standing together outside a venue",
    showOnSite: false,
    consentNeeded: true,
    approvedForPublic: false,
    notes: "Hidden. Team photo; needs consent from everyone pictured.",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photoData;
export const photos: Record<PhotoKey, Photo> = photoData;
export const showPhoto = (key: PhotoKey) => photos[key].showOnSite;
