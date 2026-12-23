import type { GlobalConfig } from 'payload'
import { admin, anyone } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: admin },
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
    {
      name: 'leadAlertTo', label: 'Lead alerts go to', type: 'text',
      admin: { description: 'Who gets an email for each new enquiry. Separate several addresses with commas. Empty: the contact email above.' },
    },
    { name: 'autoReply', label: 'Send visitors a confirmation email', type: 'checkbox', defaultValue: true },
    {
      name: 'autoReplyMessage', label: 'Confirmation message', type: 'textarea',
      admin: { condition: (data) => data?.autoReply !== false, description: 'Empty: a standard "a partner will reply within one business day" message.' },
    },
    { name: 'budgets', type: 'array', admin: { description: 'Budget ranges offered on the contact form' }, fields: [{ name: 'label', type: 'text', required: true }] },
  ],
}
