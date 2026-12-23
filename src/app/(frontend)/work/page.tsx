import Image from 'next/image'
import Link from 'next/link'
import { CtaBlock } from '../_components/CtaBlock'
import { PageIntro } from '../_components/PageIntro'
import { asMedia, getClient } from '../_lib/data'

export const revalidate = 60
export const metadata = {
  title: 'Work', description: 'Case studies: what our clients walked away with.',
  alternates: { canonical: '/work' },
}

export default async function WorkPage() {
  const payload = await getClient()
  const cases = await payload.find({
    collection: 'case-studies', depth: 1, limit: 50, sort: '-updatedAt',
    where: { _status: { equals: 'published' } },
  })

  return (
    <>
      <PageIntro kick="Work" title="What clients walked away with." lead="A selection of recent engagements. Some clients prefer not to be named; we respect that." />
      <section className="wrap section-tight">
        {cases.docs.length === 0 ? (
          <p className="body">Case studies are on their way. In the meantime, we&apos;re happy to talk through similar projects on a call.</p>
        ) : (
          <div className="cases cases-list">
            {cases.docs.map((c) => {
              const cover = asMedia(c.cover)
              return (
                <article key={c.id} className="case">
                  {cover?.url && (
                    <div className="case-cover"><Image src={cover.url} alt={cover.alt || ''} fill sizes="(max-width: 900px) 100vw, 560px" /></div>
                  )}
                  <p className="muted small">{[c.client, c.tag].filter(Boolean).join(' · ')}</p>
                  {c.metric && <p className="h case-metric-sm">{c.metric} <span className="muted">{c.metricLabel}</span></p>}
                  <h2 className="h case-title">{c.title}</h2>
                  <Link href={`/work/${c.slug}`} className="link-arrow">Read the case study →</Link>
                </article>
              )
            })}
          </div>
        )}
      </section>
      <CtaBlock title="Have a similar challenge?" />
    </>
  )
}
