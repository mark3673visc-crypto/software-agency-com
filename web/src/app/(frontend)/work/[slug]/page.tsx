import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getClient } from '../../_lib/data'

export const revalidate = 60

async function getCase(slug: string) {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'case-studies', limit: 1, depth: 0,
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] },
  })
  return res.docs[0]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCase((await params).slug)
  return { title: c?.title ?? 'Case study' }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCase((await params).slug)
  if (!c) notFound()
  return (
    <article className="wrap section case-page">
      <Link href="/#work" className="link-arrow">← All results</Link>
      <p className="muted small" style={{ marginTop: 32 }}>{[c.client, c.tag].filter(Boolean).join(' · ')}</p>
      <h1 className="h h2">{c.title}</h1>
      {c.metric && <p className="h case-metric">{c.metric} <span className="muted">{c.metricLabel}</span></p>}
      <h2 className="h h3">The challenge</h2>
      <p className="body">{c.problem}</p>
      {c.approach && (<><h2 className="h h3">What we did</h2><p className="body">{c.approach}</p></>)}
      <h2 className="h h3">The result</h2>
      <p className="body">{c.impact}</p>
      <Link href="/contact" className="btn btn-primary" style={{ marginTop: 40 }}>Talk to us about a similar project</Link>
    </article>
  )
}
