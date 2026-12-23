import type { CollectionConfig } from 'payload'
import { anyone, staff } from '../access'

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Case study', plural: 'Case studies' },
  admin: {
    useAsTitle: 'title', defaultColumns: ['title', 'client', 'featured', '_status'],
    // The Preview button opens the page with the latest draft (see app/(frontend)/preview).
    preview: (doc) => (doc?.slug ? `/preview?path=${encodeURIComponent(`/work/${doc.slug}`)}` : null),
  },
  // Drafts, so nothing appears on the site until someone publishes it.
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: staff, update: staff, delete: staff,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'tag', type: 'text', admin: { description: 'Short label, e.g. "AI customer support"' } },
    { name: 'client', type: 'text' },
    { name: 'industry', type: 'relationship', relationTo: 'industries' },
    {
      type: 'row',
      fields: [
        { name: 'metric', type: 'text', admin: { description: 'Headline result, e.g. "−40%" or "12 weeks"' } },
        { name: 'metricLabel', type: 'text', admin: { description: 'e.g. "invoice processing time"' } },
      ],
    },
    { name: 'problem', type: 'textarea', required: true },
    { name: 'approach', type: 'textarea' },
    { name: 'impact', type: 'textarea', required: true },
    { name: 'body', type: 'richText' },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', description: 'Show on the home page' } },
  ],
}
