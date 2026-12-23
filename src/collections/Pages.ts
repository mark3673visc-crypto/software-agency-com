import type { CollectionConfig } from 'payload'
import { anyone, staff } from '../access'

// Simple text pages such as Privacy and Terms, shown at /<slug>.
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Text page', plural: 'Text pages' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'updatedAt'] },
  access: { read: anyone, create: staff, update: staff, delete: staff },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug', type: 'text', required: true, unique: true, index: true,
      admin: { description: 'The address: "privacy" shows at /privacy. Only privacy and terms have pages on the site so far.' },
    },
    { name: 'intro', type: 'textarea' },
    { name: 'content', type: 'richText', required: true },
  ],
}
