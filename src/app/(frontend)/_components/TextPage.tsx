import { notFound } from 'next/navigation'
import { RichText } from './RichText'
import { getClient } from '../_lib/data'
import { formatDate } from '../_lib/format'

export async function getTextPage(slug: string) {
  const payload = await getClient()
  const res = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
  return res.docs[0]
}

export async function TextPage({ slug }: { slug: string }) {
  const page = await getTextPage(slug)
  if (!page) notFound()
  return (
    <article className="wrap section-tight article">
      <h1 className="h page-title">{page.title}</h1>
      <p className="muted small case-meta">Last updated {formatDate(page.updatedAt)}</p>
      {page.intro && <p className="lead article-lead">{page.intro}</p>}
      <div className="article-body"><RichText data={page.content} /></div>
    </article>
  )
}
