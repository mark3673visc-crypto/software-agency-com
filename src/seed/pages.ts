// Starting drafts for the Privacy and Terms pages.
// Run: npm run seed:pages   — skips a page that already exists.
// These are drafts that describe what this site actually does with data. They are not legal advice:
// have them reviewed for your country before launch, and fill in the [BRACKETED] parts.
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })

// Minimal builders for the rich text editor's (Lexical) document format.
const text = (t: string, bold = false) => ({ type: 'text', text: t, format: bold ? 1 : 0, detail: 0, mode: 'normal', style: '', version: 1 })
const para = (t: string) => ({ type: 'paragraph', children: [text(t)], direction: 'ltr', format: '', indent: 0, version: 1, textFormat: 0, textStyle: '' })
const h2 = (t: string) => ({ type: 'heading', tag: 'h2', children: [text(t)], direction: 'ltr', format: '', indent: 0, version: 1 })
const list = (items: string[]) => ({
  type: 'list', listType: 'bullet', tag: 'ul', start: 1, direction: 'ltr', format: '', indent: 0, version: 1,
  children: items.map((t, i) => ({ type: 'listitem', value: i + 1, children: [text(t)], direction: 'ltr', format: '', indent: 0, version: 1 })),
})
const doc = (children: object[]) => ({ root: { type: 'root', children, direction: 'ltr', format: '', indent: 0, version: 1 } })

const pages = [
  {
    slug: 'privacy',
    title: 'Privacy policy',
    intro: '[DRAFT — review before launch.] This page explains what personal information this website collects, why, and what you can ask us to do with it.',
    content: doc([
      h2('Who we are'),
      para('This website is run by [COMPANY LEGAL NAME], [ADDRESS] ("NEXORA", "we"). For any privacy question, email [PRIVACY EMAIL].'),
      h2('What we collect'),
      para('We only collect what you choose to send us:'),
      list([
        'Contact form: your name, email address, and optionally your company, the topic you choose and your message.',
        'Newsletter sign-up: your email address.',
      ]),
      para('[If you add analytics in a later step, describe it here: the tool, what it measures, and whether it uses cookies.]'),
      h2('Why we use it'),
      list([
        'To reply to your enquiry and arrange a call.',
        'To send you new articles, if you subscribed. Every email has a way to unsubscribe.',
      ]),
      para('We do not sell your information or share it with advertisers.'),
      h2('Where it is stored'),
      para('Form submissions are stored in our database hosted by Supabase. The website is hosted by Netlify. Email notifications are sent through [EMAIL PROVIDER]. These providers process data on our behalf.'),
      h2('How long we keep it'),
      para('We keep enquiries for [PERIOD, e.g. 24 months] and newsletter addresses until you unsubscribe.'),
      h2('Your rights'),
      para('You can ask us for a copy of your information, ask us to correct it, or ask us to delete it, by emailing [PRIVACY EMAIL]. [Add any rights specific to your country, such as GDPR rights and the right to complain to a supervisory authority.]'),
    ]),
  },
  {
    slug: 'terms',
    title: 'Terms of use',
    intro: '[DRAFT — review before launch.] These terms cover the use of this website. Consulting engagements are covered by a separate written agreement.',
    content: doc([
      h2('About this website'),
      para('This website is run by [COMPANY LEGAL NAME], [ADDRESS]. By using it you agree to these terms.'),
      h2('Information on this site'),
      para('Articles and other content are general information, not advice for your specific situation. We work to keep them accurate but cannot guarantee they are complete or current.'),
      h2('Intellectual property'),
      para('The content and design of this website belong to [COMPANY LEGAL NAME] unless stated otherwise. You may share links to it, but please ask before reusing the content.'),
      h2('Links to other websites'),
      para('We are not responsible for the content of websites we link to.'),
      h2('Governing law'),
      para('These terms are governed by the laws of [JURISDICTION].'),
      h2('Contact'),
      para('Questions about these terms: [CONTACT EMAIL].'),
    ]),
  },
]

for (const p of pages) {
  const existing = await payload.count({ collection: 'pages', where: { slug: { equals: p.slug } } })
  if (existing.totalDocs) {
    payload.logger.info(`pages: "${p.slug}" already there, skipping`)
    continue
  }
  await payload.create({ collection: 'pages', data: p as never })
  payload.logger.info(`pages: added "${p.slug}"`)
}

process.exit(0)
