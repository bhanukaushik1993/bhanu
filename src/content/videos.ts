/**
 * Videos from Bhanu's LinkedIn, shown in the homepage "Watch" strip.
 *
 * To add one: put the MP4 in public/media/videos/ (720p is plenty), add a
 * poster JPG next to it, and add an entry below with the LinkedIn post link.
 * The strip hides itself when there is nothing to show.
 */
export type VideoEntry = {
  id: string;
  title: string;
  /** One line on what the video is about. */
  blurb: string;
  src: string;
  poster: string;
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
    id: "sample-reel",
    title: "Sample: how I think about the funnel",
    blurb: "Placeholder until your LinkedIn videos are added.",
    src: "/media/reel-720.mp4",
    poster: "/media/reel-poster.jpg",
    aspect: "landscape",
    duration: "0:17",
    showOnSite: true,
    sample: true,
  },
];

export const videosConfig = {
  /** Shows the sample card. Turn off once real videos are in. */
  showSamples: true,
};

export const visibleVideos = videos.filter(
  (v) => v.showOnSite && (!v.sample || videosConfig.showSamples),
);
