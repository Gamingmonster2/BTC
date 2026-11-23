import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * This site is fully static (SSG). Serving the prerendered route cache directly
 * from Workers Static Assets avoids re-rendering every page inside the Worker,
 * which otherwise exceeds the free-tier CPU budget under normal traffic.
 *
 * See: https://opennext.js.org/cloudflare/caching#ssg-site
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
