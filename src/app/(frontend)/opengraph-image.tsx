import { getSite } from './_lib/data'
import { ogImage, ogSize } from './_lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'NEXORA — independent AI and business consultants'
export const revalidate = 3600

export default async function Image() {
  const site = await getSite()
  return ogImage({
    brand: site.brand,
    kick: 'Independent AI & business consultants',
    title: 'A small senior team for your biggest decisions.',
  })
}
