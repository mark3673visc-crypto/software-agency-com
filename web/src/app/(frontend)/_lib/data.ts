import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'

export const getClient = () => getPayload({ config })

export async function getSite() {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
}

export async function getHomeData() {
  const payload = await getClient()
  const [site, team, services, offers, cases, testimonials, faqs] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.find({ collection: 'team', sort: 'order', limit: 12, depth: 1 }),
    payload.find({ collection: 'services', sort: 'order', limit: 6, depth: 0 }),
    payload.find({ collection: 'offers', sort: 'order', limit: 6, depth: 0 }),
    payload.find({
      collection: 'case-studies', limit: 2, depth: 0, sort: '-updatedAt',
      where: { and: [{ featured: { equals: true } }, { _status: { equals: 'published' } }] },
    }),
    payload.find({ collection: 'testimonials', limit: 1, depth: 1, where: { featured: { equals: true } } }),
    payload.find({ collection: 'faqs', sort: 'order', limit: 10, depth: 0 }),
  ])
  return {
    site, team: team.docs, services: services.docs, offers: offers.docs,
    cases: cases.docs, testimonial: testimonials.docs[0], faqs: faqs.docs,
  }
}

// An upload field holds an id until it is populated (depth >= 1); only use it once it is a document.
export const asMedia = (v: unknown): Media | null =>
  v && typeof v === 'object' && 'url' in v ? (v as Media) : null

export const bookingHref = (site: { bookingUrl?: string | null }) => site.bookingUrl || '/contact'
