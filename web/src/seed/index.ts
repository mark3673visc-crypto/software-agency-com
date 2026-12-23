// Copies the old site's content (exported from server/src/content.js into content.json) into Payload.
// Run once: npm run seed   — it skips anything that already exists, so it is safe to run again.
import { getPayload } from 'payload'
import config from '@payload-config'
import content from './content.json' with { type: 'json' }

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const payload = await getPayload({ config })

async function isEmpty(collection: 'services' | 'industries' | 'case-studies' | 'posts') {
  const { totalDocs } = await payload.count({ collection })
  if (totalDocs) payload.logger.info(`${collection}: ${totalDocs} already there, skipping`)
  return totalDocs === 0
}

if (await isEmpty('services')) {
  for (const [i, s] of content.services.entries()) {
    await payload.create({
      collection: 'services',
      data: { title: s.title, slug: s.slug, icon: s.icon, summary: s.summary, items: s.items.map((label) => ({ label })), order: i },
    })
  }
  payload.logger.info(`services: added ${content.services.length}`)
}

if (await isEmpty('industries')) {
  for (const [i, s] of content.industries.entries()) {
    await payload.create({
      collection: 'industries',
      data: { title: s.title, icon: s.icon, text: s.text, areas: s.areas.map((label) => ({ label })), order: i },
    })
  }
  payload.logger.info(`industries: added ${content.industries.length}`)
}

// The old site's "concepts" are illustrative examples, not real client work,
// so they go in as drafts: they stay off the site until someone edits and publishes them.
if (await isEmpty('case-studies')) {
  for (const c of content.concepts) {
    await payload.create({
      collection: 'case-studies',
      draft: true,
      data: { title: c.title, slug: slugify(c.title), tag: c.tag, problem: c.problem, impact: c.impact, _status: 'draft' },
    })
  }
  payload.logger.info(`case-studies: added ${content.concepts.length} as drafts`)
}

if (await isEmpty('posts')) {
  for (const p of content.posts) {
    await payload.create({
      collection: 'posts',
      data: {
        title: p.title, slug: p.slug, category: p.category as never, excerpt: p.excerpt,
        minutes: p.minutes, publishedAt: new Date(p.date).toISOString(), _status: 'published',
      },
    })
  }
  payload.logger.info(`posts: added ${content.posts.length}`)
}

const site = await payload.findGlobal({ slug: 'site-settings' })
if (!site.email) {
  await payload.updateGlobal({
    slug: 'site-settings',
    data: { ...content.site, budgets: content.budgets.map((label) => ({ label })) },
  })
  payload.logger.info('site-settings: filled in')
}

const process_ = await payload.findGlobal({ slug: 'process' })
if (!process_.steps?.length) {
  await payload.updateGlobal({
    slug: 'process',
    data: {
      steps: content.steps.map((s) => ({
        title: s.title, text: s.text, outcome: s.outcome, questions: s.questions.map((question) => ({ question })),
      })),
    },
  })
  payload.logger.info('process: added 5 steps')
}

payload.logger.info('Seed finished.')
process.exit(0)
