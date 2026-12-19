/**
 * Videos from Bhanu's LinkedIn, shown in the homepage "Watch" strip.
 *
 * Files come from each post's public LinkedIn embed (720p MP4, cover image and
 * auto captions). To add one: put the MP4, a 6-second -preview.mp4, a poster JPG
 * and a .vtt in public/media/videos/, then add an entry below.
 * The strip hides itself when there is nothing to show.
 */
export type VideoEntry = {
  id: string;
  title: string;
  /** One line on what the video is about. */
  blurb: string;
  src: string;
  /** Short muted loop played on hover. */
  preview?: string;
  poster: string;
  /** WebVTT captions (from LinkedIn's auto captions). */
  captions?: string;
  /** Shape of the video as recorded on LinkedIn. */
  aspect: "portrait" | "square" | "landscape";
  /** Running time, e.g. "1:24". */
  duration?: string;
  linkedinUrl?: string;
  showOnSite: boolean;
  /** Placeholder shown only while real videos are missing. */
  sample?: boolean;
};

export const videos: VideoEntry[] = [
  {
    id: "2026-11-23-falling-cpl",
    title: "A falling CPL can cost you more",
    blurb: "Why the cheapest lead on your dashboard can be the most expensive one.",
    src: "/media/videos/2026-11-23-falling-cpl.mp4",
    preview: "/media/videos/2026-11-23-falling-cpl-preview.mp4",
    poster: "/media/videos/2026-11-23-falling-cpl.jpg",
    captions: "/media/videos/2026-11-23-falling-cpl.vtt",
    aspect: "portrait",
    duration: "2:29",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7530578601444880384/",
    showOnSite: true,
  },
  {
    id: "2026-11-03-only-this-brand",
    title: "Could only your brand have made this?",
    blurb: "On content that sounds like everyone else, and how to fix it.",
    src: "/media/videos/2026-11-03-only-this-brand.mp4",
    preview: "/media/videos/2026-11-03-only-this-brand-preview.mp4",
    poster: "/media/videos/2026-11-03-only-this-brand.jpg",
    captions: "/media/videos/2026-11-03-only-this-brand.vtt",
    aspect: "portrait",
    duration: "2:34",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7523376232504209408/",
    showOnSite: true,
  },
  {
    id: "2026-11-02-chatgpt-headphones",
    title: "I bought headphones ChatGPT picked",
    blurb: "What AI search means for how people choose brands now.",
    src: "/media/videos/2026-11-02-chatgpt-headphones.mp4",
    preview: "/media/videos/2026-11-02-chatgpt-headphones-preview.mp4",
    poster: "/media/videos/2026-11-02-chatgpt-headphones.jpg",
    captions: "/media/videos/2026-11-02-chatgpt-headphones.vtt",
    aspect: "portrait",
    duration: "2:30",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7522881542625337344/",
    showOnSite: true,
  },
  {
    id: "2026-10-28-agency-selling-vs-delivering",
    title: "3 checks before you sign an agency",
    blurb: "Is the agency better at selling its services than delivering results?",
    src: "/media/videos/2026-10-28-agency-selling-vs-delivering.mp4",
    preview: "/media/videos/2026-10-28-agency-selling-vs-delivering-preview.mp4",
    poster: "/media/videos/2026-10-28-agency-selling-vs-delivering.jpg",
    captions: "/media/videos/2026-10-28-agency-selling-vs-delivering.vtt",
    aspect: "portrait",
    duration: "1:20",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7521095211679404032/",
    showOnSite: true,
  },
  {
    id: "2026-10-26-dpdp-act-may-2027",
    title: "May 2027: remember this date",
    blurb: "What India's DPDP Act means for every marketer.",
    src: "/media/videos/2026-10-26-dpdp-act-may-2027.mp4",
    preview: "/media/videos/2026-10-26-dpdp-act-may-2027-preview.mp4",
    poster: "/media/videos/2026-10-26-dpdp-act-may-2027.jpg",
    captions: "/media/videos/2026-10-26-dpdp-act-may-2027.vtt",
    aspect: "portrait",
    duration: "2:07",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7520371621421858817/",
    showOnSite: true,
  },
  {
    id: "2026-10-23-performance-marketing-alone",
    title: "Performance marketing alone won't do",
    blurb: "Why brand and performance have to work together to stay profitable.",
    src: "/media/videos/2026-10-23-performance-marketing-alone.mp4",
    preview: "/media/videos/2026-10-23-performance-marketing-alone-preview.mp4",
    poster: "/media/videos/2026-10-23-performance-marketing-alone.jpg",
    captions: "/media/videos/2026-10-23-performance-marketing-alone.vtt",
    aspect: "portrait",
    duration: "1:25",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7519468017664233472/",
    showOnSite: true,
  },
];

export const videosConfig = {
  /** Shows the sample card. Turn off once real videos are in. */
  showSamples: false,
};

export const visibleVideos = videos.filter(
  (v) => v.showOnSite && (!v.sample || videosConfig.showSamples),
);
