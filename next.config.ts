import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;

// Gives `next dev` access to Cloudflare bindings (IMAGES, env vars...)
initOpenNextCloudflareForDev();
