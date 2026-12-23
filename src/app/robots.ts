import type { MetadataRoute } from 'next'
import { noIndex, siteUrl } from '@/siteUrl'

// /robots.txt — keep crawlers out of the admin and API; keep staging out of search entirely.
export default function robots(): MetadataRoute.Robots {
  if (noIndex()) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/preview'] },
    sitemap: `${siteUrl()}/sitemap.xml`,
  }
}
