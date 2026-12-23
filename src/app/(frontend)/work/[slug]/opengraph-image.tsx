import { getClient, getSite } from '../../_lib/data'
import { ogImage, ogSize } from '../../_lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Case study'
export const revalidate = 3600

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getClient()
  const [site, res] = await Promise.all([
    getSite(),
    payload.find({
      collection: 'case-studies', limit: 1, depth: 0, select: { title: true },
      where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
    }),
  ])
  return ogImage({ brand: site.brand, kick: 'Case study', title: res.docs[0]?.title ?? site.brand })
}
