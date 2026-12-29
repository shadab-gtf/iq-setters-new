import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  images: {
    // AVIF first: noticeably smaller than WebP for the photographic artwork, with WebP as the fallback.
    formats: ["image/avif", "image/webp"],
    // 480 and 560 fill the gap below the 640 device size, so phone-width cards stop downloading oversize files.
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480, 560],
  },
  experimental: {
    agentUpgrade: false,
    // Unknown addresses get a standalone 404 (app/global-not-found.tsx) instead of one embedded in every page.
    globalNotFound: true,
    // Job applications carry a CV of up to 5 MB; the default 1 MB limit would reject most of them.
    serverActions: { bodySizeLimit: "6mb" },
  },
};

export default nextConfig;
