import type { NextConfig } from "next";

// STATIC_PREVIEW=1 builds a plain static export (out/) for sharing a preview without a server.
const staticPreview = process.env.STATIC_PREVIEW === "1";

const nextConfig: NextConfig = {
  ...(staticPreview ? { output: "export" as const } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: staticPreview,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 2000],
    imageSizes: [64, 128, 256, 384],
    qualities: [70, 75, 80],
  },
};

export default nextConfig;
