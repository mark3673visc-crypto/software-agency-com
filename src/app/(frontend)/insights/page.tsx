import Link from 'next/link'
import type { Where } from 'payload'
import { CATEGORIES } from '@/collections/Posts'
import { NewsletterForm } from '../_components/NewsletterForm'
import { PageIntro } from '../_components/PageIntro'
import { getClient } from '../_lib/data'
import { formatDate, slugifyCategory } from '../_lib/format'

export const metadata = {
  title: 'Insights', description: 'Practical writing on AI, business strategy and technology decisions.',
  alternates: { canonical: '/insights' },
}

export default async function InsightsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category: categorySlug } = await searchParams
  const category = CATEGORIES.find((c) => slugifyCategory(c) === categorySlug)

  const payload = await getClient()
  const published: Where = { _status: { equals: 'published' } }
  const [posts, all] = await Promise.all([
    payload.find({
      collection: 'posts', depth: 0, limit: 100, sort: '-publishedAt',
      where: category ? { and: [published, { category: { equals: category } }] } : published,
    }),
    payload.find({ collection: 'posts', depth: 0, limit: 500, select: { category: true }, where: published }),
  ])
  // Only offer categories that have at least one published article.
  const used = CATEGORIES.filter((c) => all.docs.some((p) => p.category === c))

  return (
    <>
      <PageIntro kick="Insights" title="Notes on AI, strategy and building things." lead="Practical writing from the partners: what we're seeing with clients and how we think about it." />
      <section className="wrap section-tight">
        {used.length > 1 && (
          <nav aria-label="Article categories" className="pills">
            <Link href="/insights" className={`pill${!category ? ' pill-active' : ''}`} aria-current={!category ? 'page' : undefined}>All</Link>
            {used.map((c) => (
              <Link key={c} href={`/insights?category=${slugifyCategory(c)}`} className={`pill${c === category ? ' pill-active' : ''}`} aria-current={c === category ? 'page' : undefined}>
                {c}
              </Link>
            ))}
          </nav>
        )}
        {posts.docs.length === 0 ? (
          <p className="body">No articles here yet.</p>
        ) : (
          <div className="posts">
            {posts.docs.map((p) => (
              <article key={p.id} className="post-card">
                <p className="muted small">{p.category}{p.minutes ? ` · ${p.minutes} min read` : ''}</p>
                <h2 className="h post-title"><Link href={`/insights/${p.slug}`}>{p.title}</Link></h2>
                <p className="body">{p.excerpt}</p>
                <p className="muted small">{formatDate(p.publishedAt)}</p>
              </article>
            ))}
          </div>
        )}
      </section>
      <section className="wrap section-tight"><NewsletterForm /></section>
    </>
  )
}
