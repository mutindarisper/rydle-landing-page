import type { MetadataRoute } from 'next'
import { SITE_URL } from '../lib/links'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/kenya` }, { url: `${SITE_URL}/pricing` }]
}
