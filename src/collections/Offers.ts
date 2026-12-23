import type { CollectionConfig } from 'payload'
import { anyone, staff } from '../access'

// The engagement packages shown under "Work with us".
export const Offers: CollectionConfig = {
  slug: 'offers',
  labels: { singular: 'Offer', plural: 'Offers' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'duration', 'price', 'highlight', 'order'] },
  defaultSort: 'order',
  access: { read: anyone, create: staff, update: staff, delete: staff },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'duration', type: 'text', required: true, admin: { description: 'e.g. "2 weeks · fixed price"' } },
    { name: 'description', type: 'textarea', required: true },
    { name: 'price', type: 'text', required: true, admin: { description: 'As it should read, e.g. "$4,500" or "From $12,000"' } },
    { name: 'includes', type: 'array', fields: [{ name: 'item', type: 'text', required: true }] },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Get in touch' },
    { name: 'highlight', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar', description: 'Show as the featured offer' } },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
