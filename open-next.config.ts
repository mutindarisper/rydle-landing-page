import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

const config = {
  // Every page is built ahead of time, so the pages are served from the static
  // assets. This cache is read-only: a page that revalidates needs the R2 one.
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  // OpenNext runs `npm run build` by default, which is what starts OpenNext.
  buildCommand: 'npx next build',
}

export default config
