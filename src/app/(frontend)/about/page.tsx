import Image from 'next/image'
import { CtaBlock } from '../_components/CtaBlock'
import { PageIntro } from '../_components/PageIntro'
import { asMedia, getClient } from '../_lib/data'

export const revalidate = 60
export const metadata = {
  title: 'About', description: 'A small senior team of consultants. Meet the partners and how we work.',
  alternates: { canonical: '/about' },
}

const REASONS = [
  { title: 'You work with the partners', text: 'The people who plan your project are the people you meet on the first call.' },
  { title: 'Honest about feasibility', text: "We tell you early when an idea won't work — and what would." },
  { title: 'Strategy that knows how things get built', text: 'Our advice is grounded in how AI and software are actually delivered.' },
]

export default async function AboutPage() {
  const payload = await getClient()
  const [team, process] = await Promise.all([
    payload.find({ collection: 'team', sort: 'order', limit: 20, depth: 1 }),
    payload.findGlobal({ slug: 'process', depth: 0 }),
  ])

  return (
    <>
      <PageIntro
        kick="About"
        title="A small team, on purpose."
        lead="We keep NEXORA small so every client works directly with senior people. We take on a handful of engagements at a time and give each one our full attention."
      />

      {team.docs.length > 0 && (
        <section className="wrap section-tight" aria-labelledby="team-heading">
          <h2 id="team-heading" className="h h2">The partners</h2>
          <div className="people">
            {team.docs.map((m) => {
              const photo = asMedia(m.photo)
              return (
                <article key={m.id} className="person">
                  <div className="photo">
                    {photo?.url ? <Image src={photo.url} alt={photo.alt || m.name} fill sizes="(max-width: 700px) 100vw, 360px" /> : <span>Photo</span>}
                  </div>
                  <h3 className="h person-name">{m.name}</h3>
                  <p className="kick">{[m.title, m.focus].filter(Boolean).join(' · ')}</p>
                  {m.bio && <p className="body">{m.bio}</p>}
                  {m.linkedin && <a href={m.linkedin} rel="noopener noreferrer" className="link-arrow">LinkedIn →</a>}
                </article>
              )
            })}
          </div>
        </section>
      )}

      <section className="band section">
        <div className="wrap">
          <p className="kick">Why work with us</p>
          <div className="reasons">
            {REASONS.map((r) => (
              <div key={r.title}>
                <h3 className="h h3">{r.title}</h3>
                <p className="body">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {!!process.steps?.length && (
        <section className="wrap section" aria-labelledby="process-heading">
          <p className="kick">How we work</p>
          <h2 id="process-heading" className="h h2 narrow">A clear path from first conversation to launch.</h2>
          <ol className="steps">
            {process.steps.map((s, i) => (
              <li key={s.id ?? s.title} className="step">
                <span className="h step-num">{i + 1}</span>
                <div>
                  <h3 className="h step-title">{s.title}</h3>
                  <p className="body">{s.text}</p>
                  {s.outcome && <p className="small step-outcome"><strong>You get:</strong> {s.outcome}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <CtaBlock />
    </>
  )
}
