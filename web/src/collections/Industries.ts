import type { CollectionConfig } from 'payload'
import { anyone, staff } from '../access'

export const Industries: CollectionConfig = {
  slug: 'industries',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'order'] },
  defaultSort: 'order',
  access: { read: anyone, create: staff, update: staff, delete: staff },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'icon', type: 'text' },
    { name: 'text', type: 'textarea', required: true },
    { name: 'areas', type: 'array', fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
