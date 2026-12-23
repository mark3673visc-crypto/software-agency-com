import { CtaBlock } from '../_components/CtaBlock'
import { Icon } from '../_components/Icon'
import { Offers } from '../_components/Offers'
import { PageIntro } from '../_components/PageIntro'
import { bookingHref, getClient, getSite } from '../_lib/data'

export const revalidate = 60
export const metadata = {
  title: 'Services',
  description: 'AI strategy, business and startup strategy, and technology decisions — from a small senior team.',
  alternates: { canonical: '/services' },
}

export default async function ServicesPage() {
  const payload = await getClient()
  const [site, services, offers] = await Promise.all([
    getSite(),
    payload.find({ collection: 'services', sort: 'order', limit: 20, depth: 0 }),
    payload.find({ collection: 'offers', sort: 'order', limit: 10, depth: 0 }),
  ])

  return (
    <>
      <PageIntro
        kick="Services"
        title="Senior advice on the decisions that shape your business."
        lead="We focus on three areas and go deep in each. Every engagement is led by a partner from start to finish."
      />

      <section className="wrap section-tight">
        {services.docs.map((s) => (
          <article key={s.id} id={s.slug} className="service-row">
            <div className="service-head">
              <Icon name={s.icon} size={36} />
              <h2 className="h h3">{s.title}</h2>
              <p className="body">{s.summary}</p>
            </div>
            {!!s.items?.length && (
              <ul className="checklist">
                {s.items.map((i) => <li key={i.id ?? i.label}>{i.label}</li>)}
              </ul>
            )}
          </article>
        ))}
      </section>

      {offers.docs.length > 0 && (
        <section className="dark section">
          <div className="wrap">
            <p className="kick">Work with us</p>
            <h2 className="h h2">Clear engagements, fixed scope.</h2>
            <Offers offers={offers.docs} bookHref={bookingHref(site)} />
          </div>
        </section>
      )}

      <CtaBlock title="Not sure where to start? Let's talk it through." />
    </>
  )
}
