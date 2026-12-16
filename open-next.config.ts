import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The portfolio is fully prerendered at build time (no revalidation),
// so the prerendered pages are served from Workers static assets: no R2/KV needed.
const config = defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

export default {
  ...config,
  // `npm run build` calls the OpenNext CLI, which then runs this to build Next.js
  // (avoids calling `npm run build` recursively).
  buildCommand: "npm run build:next",
};
