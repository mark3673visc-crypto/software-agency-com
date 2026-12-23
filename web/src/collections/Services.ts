import type { CollectionConfig } from 'payload'
import { anyone, staff } from '../access'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'order', 'updatedAt'] },
  defaultSort: 'order',
  access: { read: anyone, create: staff, update: staff, delete: staff },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'icon', type: 'text', admin: { description: 'Icon name, e.g. brain, briefcase, rocket, cpu, flask, kanban' } },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'items', type: 'array', fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
