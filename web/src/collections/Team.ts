import type { CollectionConfig } from 'payload'
import { anyone, staff } from '../access'

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Team member', plural: 'Team' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'focus', 'order'] },
  defaultSort: 'order',
  access: { read: anyone, create: staff, update: staff, delete: staff },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'focus', type: 'text', required: true, admin: { description: 'Short speciality shown under the photo, e.g. "AI strategy"' } },
    { name: 'title', type: 'text', admin: { description: 'e.g. "Partner"' } },
    { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'Portrait, 3:4 works best' } },
    { name: 'bio', type: 'textarea' },
    { name: 'linkedin', type: 'text' },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
