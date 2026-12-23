import type { GlobalConfig } from 'payload'
import { anyone, staff } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  access: { read: anyone, update: staff },
  fields: [
    { name: 'brand', type: 'text', required: true, defaultValue: 'NEXORA' },
    { name: 'tagline', type: 'text' },
    { name: 'slogan', type: 'text' },
    { type: 'row', fields: [{ name: 'email', type: 'email' }, { name: 'phone', type: 'text' }] },
    { name: 'address', type: 'text' },
    { name: 'bookingUrl', type: 'text', admin: { description: 'Calendly or Cal.com link for "Book a call"' } },
    { name: 'socials', type: 'array', fields: [{ name: 'label', type: 'text', required: true }, { name: 'url', type: 'text', required: true }] },
    {
      name: 'clients', type: 'array', admin: { description: 'Shown in the "Partners have advised teams at" strip' },
      fields: [{ name: 'name', type: 'text', required: true }, { name: 'logo', type: 'upload', relationTo: 'media' }],
    },
    { name: 'budgets', type: 'array', admin: { description: 'Budget ranges offered on the contact form' }, fields: [{ name: 'label', type: 'text', required: true }] },
  ],
}
