import type { MetadataRoute } from 'next'
import { siteUrl } from '@/siteUrl'
import { getClient } from './_lib/data'

export const revalidate = 3600

// /sitemap.xml — every public page, so search engines find new case studies and articles quickly.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const payload = await getClient()
  const published = { _status: { equals: 'published' } } as const
  const [cases, posts, pages] = await Promise.all([
    payload.find({ collection: 'case-studies', where: published, limit: 0, pagination: false, depth: 0, select: { slug: true, updatedAt: true } }),
    payload.find({ collection: 'posts', where: published, limit: 0, pagination: false, depth: 0, select: { slug: true, updatedAt: true } }),
    payload.find({ collection: 'pages', limit: 0, pagination: false, depth: 0, select: { slug: true, updatedAt: true } }),
  ])
  const fixed = ['', '/services', '/work', '/about', '/insights', '/contact'].map((p) => ({
    url: `${base}${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.8,
  }))
  return [
    ...fixed,
    ...cases.docs.map((d) => ({ url: `${base}/work/${d.slug}`, lastModified: d.updatedAt, priority: 0.7 })),
    ...posts.docs.map((d) => ({ url: `${base}/insights/${d.slug}`, lastModified: d.updatedAt, priority: 0.6 })),
    // Only privacy and terms have pages on the site so far.
    ...pages.docs.filter((d) => ['privacy', 'terms'].includes(d.slug)).map((d) => ({ url: `${base}/${d.slug}`, lastModified: d.updatedAt, priority: 0.2 })),
  ]
}
