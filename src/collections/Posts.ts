import type { CollectionConfig } from 'payload'
import { anyone, staff } from '../access'

export const CATEGORIES = [
  'Artificial Intelligence', 'AI Agents & LLMs', 'Machine Learning', 'Business Strategy',
  'Startup Development', 'Digital Transformation', 'Technology Innovation', 'Project Management',
]

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    useAsTitle: 'title', defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    preview: (doc) => (doc?.slug ? `/preview?path=${encodeURIComponent(`/insights/${doc.slug}`)}` : null),
  },
  defaultSort: '-publishedAt',
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
    create: staff, update: staff, delete: staff,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'category', type: 'select', required: true, options: CATEGORIES },
    { name: 'excerpt', type: 'textarea', required: true },
    { name: 'content', type: 'richText' },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'minutes', type: 'number', admin: { position: 'sidebar', description: 'Reading time' } },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
  ],
}
