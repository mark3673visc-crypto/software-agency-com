import type { CollectionConfig } from 'payload'
import { staff } from '../access'
import { submitSubscriber } from '../endpoints/forms'

export const Subscribers: CollectionConfig = {
  slug: 'subscribers',
  admin: { useAsTitle: 'email', defaultColumns: ['email', 'createdAt'], group: 'Sales' },
  defaultSort: '-createdAt',
  endpoints: [submitSubscriber],
  access: { read: staff, create: staff, update: staff, delete: staff },
  fields: [{ name: 'email', type: 'email', required: true, unique: true, index: true }],
}
