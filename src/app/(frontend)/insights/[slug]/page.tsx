import Image from 'next/image'
import Link from 'next/link'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { CtaBlock } from '../../_components/CtaBlock'
import { JsonLd } from '../../_components/JsonLd'
import { NewsletterForm } from '../../_components/NewsletterForm'
import { siteUrl } from '@/siteUrl'
import { RichText, hasText } from '../../_components/RichText'
import { asMedia, getClient, getSite } from '../../_lib/data'
import { formatDate } from '../../_lib/format'

export const revalidate = 60

// Build every published page ahead of time; new ones are built on their first visit.
export async function generateStaticParams() {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'posts', limit: 0, pagination: false, depth: 0, select: { slug: true },
    where: { _status: { equals: 'published' } },
  })
  return docs.map((d) => ({ slug: d.slug }))
}

async function getPost(slug: string) {
  const payload = await getClient()
  // In preview (staff only, see preview/route.ts) show the latest draft, published or not.
  const { isEnabled: preview } = await draftMode()
  const res = await payload.find({
    collection: 'posts', limit: 1, depth: 1, draft: preview,
    where: preview ? { slug: { equals: slug } } : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
  })
  return res.docs[0]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug)
  if (!p) return { title: 'Article' }
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/insights/${p.slug}` } }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const [p, site] = await Promise.all([getPost((await params).slug), getSite()])
  if (!p) notFound()
  const cover = asMedia(p.cover)
  return (
    <>
      <JsonLd
        data={{
          '@type': 'Article',
          headline: p.title,
          description: p.excerpt,
          url: `${siteUrl()}/insights/${p.slug}`,
          ...(p.publishedAt && { datePublished: p.publishedAt }),
          dateModified: p.updatedAt,
          publisher: { '@type': 'Organization', name: site.brand, url: siteUrl() },
        }}
      />
      <article className="wrap section-tight article">
        <Link href="/insights" className="link-arrow">← All articles</Link>
        <p className="muted small case-meta">
          {p.category}{p.minutes ? ` · ${p.minutes} min read` : ''}{p.publishedAt ? ` · ${formatDate(p.publishedAt)}` : ''}
        </p>
        <h1 className="h page-title">{p.title}</h1>
        <p className="lead article-lead">{p.excerpt}</p>
        {cover?.url && (
          <div className="case-hero"><Image src={cover.url} alt={cover.alt || ''} fill priority sizes="(max-width: 900px) 100vw, 760px" /></div>
        )}
        {hasText(p.content) && <div className="article-body"><RichText data={p.content} /></div>}
      </article>
      <section className="wrap section-tight article"><NewsletterForm /></section>
      <CtaBlock title="Want to talk about this for your business?" />
    </>
  )
}
