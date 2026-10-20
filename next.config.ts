import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds the production site as plain files (out/) for Namecheap
// shared hosting, which has no Node server. Pages are written as folder/index.html
// so Apache serves /about/ without rewrite rules.
// STATIC_PREVIEW=1 builds the same export with flat about.html files for the
// shareable preview.
const staticExport = process.env.STATIC_EXPORT === "1";
const staticPreview = process.env.STATIC_PREVIEW === "1";
const exportBuild = staticExport || staticPreview;

const nextConfig: NextConfig = {
  ...(exportBuild ? { output: "export" as const } : {}),
  ...(staticExport ? { trailingSlash: true } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Shared hosting can't resize images on request, so exports ship the
    // already-compressed originals.
    unoptimized: exportBuild,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 2000],
    imageSizes: [64, 128, 256, 384],
    qualities: [70, 75, 80],
  },
};

export default nextConfig;
