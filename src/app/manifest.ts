import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${site.domain}`,
    short_name: site.domain,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#111210",
    theme_color: "#111210",
    icons: [
      { src: "/brand/android-chrome-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/android-chrome-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
