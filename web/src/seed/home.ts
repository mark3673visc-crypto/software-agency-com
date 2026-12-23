// Loads the content for the "Partners" home page design (direction D).
// Run: npm run seed:home   — each part is skipped if it already has content, so it is safe to rerun.
// Text in [SQUARE BRACKETS] is a placeholder: replace it in the admin before launch.
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })
const log = (m: string) => payload.logger.info(m)

// 1. Services: a small consulting team presents three focus areas instead of six service lines.
//    The old six are folded into these three; their bullet lists become each area's details.
const services = await payload.find({ collection: 'services', limit: 100, depth: 0 })
if (services.totalDocs !== 3) {
  const old = Object.fromEntries(services.docs.map((s) => [s.slug, s.items?.map((i) => i.label) ?? []]))
  await payload.delete({ collection: 'services', where: { id: { exists: true } } })
  const areas = [
    {
      title: 'AI strategy', slug: 'ai-strategy', icon: 'spark',
      summary: 'Where AI will genuinely pay off in your business, which use cases to start with, and how to build or buy them.',
      items: old.ai ?? [],
    },
    {
      title: 'Business & startup strategy', slug: 'business-strategy', icon: 'chart',
      summary: 'Validating ideas, shaping business models and MVPs, and getting ready to raise or grow.',
      items: [...(old.business ?? []), ...(old.startup ?? [])],
    },
    {
      title: 'Technology decisions', slug: 'technology', icon: 'chip',
      summary: 'Architecture, vendors and delivery partners — and senior oversight while they build.',
      items: [...(old.technology ?? []), ...(old.research ?? []), ...(old.delivery ?? [])],
    },
  ]
  for (const [i, a] of areas.entries()) {
    await payload.create({ collection: 'services', data: { ...a, items: a.items.map((label) => ({ label })), order: i } })
  }
  log(`services: replaced ${services.totalDocs} with 3 focus areas`)
}

if (!(await payload.count({ collection: 'team' })).totalDocs) {
  const team = [
    { name: '[NAME]', focus: 'AI strategy', title: 'Partner' },
    { name: '[NAME]', focus: 'Business & startups', title: 'Partner' },
    { name: '[NAME]', focus: 'Technology & delivery', title: 'Partner' },
  ]
  for (const [i, t] of team.entries()) await payload.create({ collection: 'team', data: { ...t, order: i } })
  log('team: added 3 placeholder partners')
}

if (!(await payload.count({ collection: 'offers' })).totalDocs) {
  const offers = [
    {
      name: 'Opportunity Sprint', duration: '2 weeks · fixed price', price: '[PRICE]', ctaLabel: 'Start with a sprint',
      description: 'We map your ideas, test feasibility and hand you a prioritised plan you can act on.',
    },
    {
      name: 'Strategy & Roadmap', duration: '4–6 weeks · most popular', price: 'From [PRICE]', ctaLabel: 'Plan a roadmap', highlight: true,
      description: 'Business model, architecture and a staged roadmap with milestones, owners and budget.',
    },
    {
      name: 'Advisory Retainer', duration: 'Monthly · cancel anytime', price: '[PRICE]/mo', ctaLabel: 'Talk about advisory',
      description: 'A partner on call for decisions, reviews and keeping your build team on track.',
    },
  ]
  for (const [i, o] of offers.entries()) await payload.create({ collection: 'offers', data: { ...o, order: i } })
  log('offers: added 3')
}

if (!(await payload.count({ collection: 'faqs' })).totalDocs) {
  const faqs = [
    { question: 'Who will actually do the work?', answer: "The partners you meet on the first call. We don't hand projects to juniors." },
    { question: 'Do you build software too?', answer: '[ANSWER]' },
    { question: 'How many clients do you take on at once?', answer: '[ANSWER]' },
    { question: 'Can you work with our in-house team?', answer: '[ANSWER]' },
  ]
  for (const [i, f] of faqs.entries()) await payload.create({ collection: 'faqs', data: { ...f, order: i } })
  log('faqs: added 4')
}

if (!(await payload.count({ collection: 'testimonials' })).totalDocs) {
  await payload.create({
    collection: 'testimonials',
    data: {
      quote: '[TESTIMONIAL — what it was like to work directly with the partners.]',
      name: '[NAME]', role: '[ROLE]', company: '[COMPANY]', featured: true,
    },
  })
  log('testimonials: added 1 placeholder')
}

const featured = await payload.count({ collection: 'case-studies', where: { featured: { equals: true } } })
if (!featured.totalDocs) {
  const cases = [
    {
      title: 'A go/no-go on AI document automation in two weeks — and a roadmap that saved [X] hours a month.',
      slug: 'placeholder-finance', tag: 'Finance', client: '[CLIENT]',
      problem: '[PROBLEM]', impact: '[IMPACT]',
    },
    {
      title: 'From idea to an investor-ready MVP plan, and a delivery partner chosen with confidence.',
      slug: 'placeholder-startup', tag: 'Startup', client: '[CLIENT]',
      problem: '[PROBLEM]', impact: '[IMPACT]',
    },
  ]
  for (const c of cases) {
    await payload.create({ collection: 'case-studies', data: { ...c, featured: true, _status: 'published' } })
  }
  log('case-studies: added 2 featured placeholders')
}

const site = await payload.findGlobal({ slug: 'site-settings' })
if (!site.clients?.length) {
  await payload.updateGlobal({
    slug: 'site-settings',
    data: { clients: ['[CLIENT]', '[CLIENT]', '[CLIENT]', '[CLIENT]'].map((name) => ({ name })) },
  })
  log('site-settings: added 4 placeholder clients')
}

log('Home page content ready.')
process.exit(0)
