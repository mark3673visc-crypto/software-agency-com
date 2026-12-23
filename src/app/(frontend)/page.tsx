import Image from 'next/image'
import Link from 'next/link'
import { Icon } from './_components/Icon'
import { asMedia, bookingHref, getHomeData } from './_lib/data'

// Re-read content from Payload at most once a minute.
export const revalidate = 60

export default async function HomePage() {
  const { site, team, services, offers, cases, testimonial, faqs } = await getHomeData()
  const book = bookingHref(site)
  const testimonialPhoto = asMedia(testimonial?.photo)

  return (
    <>
      <section className="wrap hero">
        <div className="hero-text">
          <p className="kick">Independent AI &amp; business consultants</p>
          <h1 className="h hero-title">A small senior team for your biggest decisions.</h1>
          <p className="lead">
            No account managers, no junior hand-offs. You work directly with the partners who plan your AI, product or
            business strategy — from first question to launch.
          </p>
          <div className="actions">
            <a href={book} className="btn btn-primary">Book a free 30-min call</a>
            <Link href="/#work-with-us" className="btn btn-outline">See how we work</Link>
          </div>
        </div>

        {team.length > 0 && (
          <div id="team" className="team-grid">
            {team.slice(0, 3).map((m, i) => {
              const photo = asMedia(m.photo)
              return (
                <div key={m.id} className={`team-card${i === 1 ? ' offset' : ''}`}>
                  <div className="photo">
                    {photo?.url ? (
                      <Image src={photo.url} alt={photo.alt || m.name} fill sizes="(max-width: 700px) 30vw, 180px" />
                    ) : (
                      <span>Photo</span>
                    )}
                  </div>
                  <div>
                    <p className="team-name">{m.name}</p>
                    <p className="muted small">{m.focus}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {!!site.clients?.length && (
        <section aria-label="Clients" className="band">
          <div className="wrap clients">
            <p className="muted small">Partners have advised teams at</p>
            {site.clients.map((c, i) => {
              const logo = asMedia(c.logo)
              return logo?.url ? (
                <Image key={c.id ?? i} src={logo.url} alt={c.name} width={120} height={36} className="client-logo" />
              ) : (
                <span key={c.id ?? i} className="client-name">{c.name}</span>
              )
            })}
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="wrap section">
          <p className="kick">What we help with</p>
          <h2 className="h h2 narrow">
            {services.length === 3 ? 'Three kinds of decisions' : 'The decisions we help with'}, one team that understands all of them.
          </h2>
          <div className="services">
            {services.map((s) => (
              <div key={s.id}>
                <Icon name={s.icon} />
                <h3 className="h h3">{s.title}</h3>
                <p className="body">{s.summary}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {offers.length > 0 && (
        <section id="work-with-us" className="band section">
          <div className="wrap">
            <p className="kick">Work with us</p>
            <h2 className="h h2">Clear engagements, fixed scope.</h2>
            <div className="offers">
              {offers.map((o) => (
                <article key={o.id} className={`offer${o.highlight ? ' offer-highlight' : ''}`}>
                  <p className="offer-meta">{o.duration}</p>
                  <h3 className="h offer-name">{o.name}</h3>
                  <p className="offer-desc">{o.description}</p>
                  <p className="h offer-price">{o.price}</p>
                  <a href={book} className={`btn ${o.highlight ? 'btn-light' : 'btn-dark-outline'} offer-cta`}>
                    {o.ctaLabel || 'Get in touch'}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {(cases.length > 0 || testimonial) && (
        <section id="work" className="wrap section">
          <p className="kick">Recent results</p>
          <h2 className="h h2">What clients walked away with.</h2>
          {cases.length > 0 && (
            <div className="cases">
              {cases.map((c) => (
                <article key={c.id} className="case">
                  <p className="muted small">{[c.client, c.tag].filter(Boolean).join(' · ')}</p>
                  <h3 className="h case-title">{c.title}</h3>
                  <Link href={`/work/${c.slug}`} className="link-arrow">Read the case study →</Link>
                </article>
              ))}
            </div>
          )}
          {testimonial && (
            <figure className="quote">
              <div className="quote-photo">
                {testimonialPhoto?.url ? (
                  <Image src={testimonialPhoto.url} alt={testimonialPhoto.alt || testimonial.name} fill sizes="88px" />
                ) : (
                  <span>Photo</span>
                )}
              </div>
              <blockquote className="h">“{testimonial.quote}”</blockquote>
              <figcaption>
                {testimonial.name}
                {testimonial.role && `, ${testimonial.role}`}
                {testimonial.company && ` at ${testimonial.company}`}
              </figcaption>
            </figure>
          )}
        </section>
      )}

      {faqs.length > 0 && (
        <section id="faq" className="band section">
          <div className="wrap split">
            <div className="split-side">
              <p className="kick">FAQ</p>
              <h2 className="h h2">Working with a small team.</h2>
            </div>
            <div className="split-main faqs">
              {faqs.map((f, i) => (
                <details key={f.id} open={i === 0} className="faq">
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="wrap section">
        <div className="cta">
          <div className="cta-text">
            <h2 className="h cta-title">Talk to a partner, not a sales team.</h2>
            <p className="lead">
              A free 30-minute call about your idea or challenge. You&apos;ll leave with honest next steps, whether or not
              we work together.
            </p>
          </div>
          <div className="cta-actions">
            <a href={book} className="btn btn-primary btn-lg">Pick a time</a>
            {site.email && <a href={`mailto:${site.email}`} className="btn btn-outline btn-lg">{site.email}</a>}
          </div>
        </div>
      </section>
    </>
  )
}
