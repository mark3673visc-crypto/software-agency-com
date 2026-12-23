import type { GlobalConfig } from 'payload'
import { anyone, staff } from '../access'

export const Process: GlobalConfig = {
  slug: 'process',
  label: 'How it works',
  access: { read: anyone, update: staff },
  fields: [
    {
      name: 'steps', type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
        { name: 'questions', type: 'array', fields: [{ name: 'question', type: 'text', required: true }] },
        { name: 'outcome', type: 'text' },
      ],
    },
  ],
}
