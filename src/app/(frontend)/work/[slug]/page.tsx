import Image from 'next/image'
import Link from 'next/link'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { CtaBlock } from '../../_components/CtaBlock'
import { RichText, hasText } from '../../_components/RichText'
import { asMedia, getClient } from '../../_lib/data'

export const revalidate = 60

// Build every published page ahead of time; new ones are built on their first visit.
export async function generateStaticParams() {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'case-studies', limit: 0, pagination: false, depth: 0, select: { slug: true },
    where: { _status: { equals: 'published' } },
  })
  return docs.map((d) => ({ slug: d.slug }))
}

async function getCase(slug: string) {
  const payload = await getClient()
  // In preview (staff only, see preview/route.ts) show the latest draft, published or not.
  const { isEnabled: preview } = await draftMode()
  const res = await payload.find({
    collection: 'case-studies', limit: 1, depth: 1, draft: preview,
    where: preview ? { slug: { equals: slug } } : { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
  })
  return res.docs[0]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCase((await params).slug)
  if (!c) return { title: 'Case study' }
  return { title: c.title, description: c.problem, alternates: { canonical: `/work/${c.slug}` } }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCase((await params).slug)
  if (!c) notFound()
  const cover = asMedia(c.cover)
  return (
    <>
      <article className="wrap section-tight case-page">
        <Link href="/work" className="link-arrow">← All case studies</Link>
        <p className="muted small case-meta">{[c.client, c.tag].filter(Boolean).join(' · ')}</p>
        <h1 className="h page-title">{c.title}</h1>
        {c.metric && <p className="h case-metric">{c.metric} <span className="muted">{c.metricLabel}</span></p>}
        {cover?.url && (
          <div className="case-hero"><Image src={cover.url} alt={cover.alt || ''} fill priority sizes="(max-width: 900px) 100vw, 820px" /></div>
        )}
        <h2 className="h h3">The challenge</h2>
        <p className="body">{c.problem}</p>
        {c.approach && (<><h2 className="h h3">What we did</h2><p className="body">{c.approach}</p></>)}
        <h2 className="h h3">The result</h2>
        <p className="body">{c.impact}</p>
        {hasText(c.body) && <div className="case-body"><RichText data={c.body} /></div>}
      </article>
      <CtaBlock title="Talk to us about a similar project." />
    </>
  )
}
