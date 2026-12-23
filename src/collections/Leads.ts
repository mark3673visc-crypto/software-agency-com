import type { CollectionConfig } from 'payload'
import { admin, staff } from '../access'
import { sendLeadEmails } from '../email/leadEmails'
import { submitLead } from '../endpoints/forms'

// Consultation requests. Visitors submit them through /api/leads/submit (see endpoints/forms.ts),
// which validates the form; only staff can read or change them here, and only admins can delete them.
export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email', 'category', 'status', 'createdAt'], group: 'Sales' },
  defaultSort: '-createdAt',
  endpoints: [submitLead],
  access: { read: staff, create: staff, update: staff, delete: admin },
  hooks: { afterChange: [sendLeadEmails] },
  fields: [
    {
      name: 'status', type: 'select', defaultValue: 'new', required: true, admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Qualified', value: 'qualified' },
        { label: 'Won', value: 'won' },
        { label: 'Lost', value: 'lost' },
      ],
    },
    { name: 'internalNotes', type: 'textarea', admin: { position: 'sidebar' } },
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'email', type: 'email', required: true }] },
    { type: 'row', fields: [{ name: 'company', type: 'text' }, { name: 'role', type: 'text' }, { name: 'country', type: 'text' }] },
    { type: 'row', fields: [{ name: 'category', type: 'text' }, { name: 'budget', type: 'text' }, { name: 'preferredDate', type: 'text' }] },
    { name: 'description', type: 'textarea', required: true },
  ],
}
