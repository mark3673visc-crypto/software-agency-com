import type { CollectionAfterChangeHook } from 'payload'
import type { Lead } from '../payload-types'

// The public address of the site, for links in emails. Netlify sets URL on every deploy.
export const siteUrl = () => (process.env.SITE_URL || process.env.URL || 'http://localhost:3000').replace(/\/$/, '')

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const LABELS: [keyof Lead, string][] = [
  ['name', 'Name'], ['email', 'Email'], ['company', 'Company'], ['role', 'Role'], ['country', 'Country'],
  ['category', 'Topic'], ['budget', 'Budget'], ['preferredDate', 'Preferred date'], ['description', 'Message'],
]

const splitAddresses = (v?: string | null) =>
  (v || '').split(/[,;\s]+/).map((s) => s.trim()).filter((s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))

// When a visitor sends the contact form: tell the team, and send the visitor a short confirmation.
// A failed email never loses the lead: it is already saved, and the error goes to the server log.
export const sendLeadEmails: CollectionAfterChangeHook<Lead> = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  const { payload } = req
  const site = await payload.findGlobal({ slug: 'site-settings', depth: 0, req })
  const brand = site.brand || 'NEXORA'
  const rows = LABELS.filter(([k]) => doc[k])

  const team = splitAddresses(site.leadAlertTo).length ? splitAddresses(site.leadAlertTo) : splitAddresses(site.email)
  if (team.length) {
    const link = `${siteUrl()}/admin/collections/leads/${doc.id}`
    try {
      await payload.sendEmail({
        to: team,
        replyTo: doc.email,
        subject: `New enquiry: ${doc.name}${doc.company ? ` (${doc.company})` : ''}`,
        text: [...rows.map(([k, label]) => `${label}: ${doc[k]}`), '', `Open in the admin: ${link}`].join('\n'),
        html:
          `<p>A new enquiry came in through the website.</p><table cellpadding="6" style="border-collapse:collapse">` +
          rows.map(([k, label]) => `<tr><td style="vertical-align:top;color:#566073">${label}</td><td style="white-space:pre-wrap">${esc(doc[k])}</td></tr>`).join('') +
          `</table><p><a href="${esc(link)}">Open it in the admin</a> · reply to this email to answer ${esc(doc.name)} directly.</p>`,
      })
    } catch (err) {
      payload.logger.error({ err }, `Could not send the new-lead alert for lead ${doc.id}`)
    }
  } else {
    payload.logger.warn('No lead alert address: set "Lead alerts go to" or the contact email in Site settings.')
  }

  if (site.autoReply !== false) {
    // Anyone can type any address into the form, so the confirmation carries none of their text:
    // only the first word of the name, letters only, so the form can't be used to send spam.
    const first = (doc.name.split(/\s+/)[0] || '').replace(/[^\p{L}'-]/gu, '').slice(0, 40)
    const message = site.autoReplyMessage ||
      'Thanks for getting in touch. A partner will read your message and reply within one business day to set up a free 30-minute call.'
    try {
      await payload.sendEmail({
        to: doc.email,
        ...(team[0] && { replyTo: team[0] }),
        subject: `Thanks for contacting ${brand}`,
        text: `Hi${first ? ` ${first}` : ''},\n\n${message}\n\n— The ${brand} team`,
        html: `<p>Hi${first ? ` ${esc(first)}` : ''},</p><p style="white-space:pre-wrap">${esc(message)}</p><p>— The ${esc(brand)} team</p>`,
      })
    } catch (err) {
      payload.logger.error({ err }, `Could not send the confirmation email for lead ${doc.id}`)
    }
  }
  return doc
}
