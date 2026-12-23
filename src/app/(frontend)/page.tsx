import Image from 'next/image'
import Link from 'next/link'
import { CtaBlock } from './_components/CtaBlock'
import { Icon } from './_components/Icon'
import { JsonLd } from './_components/JsonLd'
import { Offers } from './_components/Offers'
import { siteUrl } from '@/siteUrl'
import { asMedia, bookingHref, getHomeData } from './_lib/data'

// Re-read content from Payload at most once a minute.
export const revalidate = 60

export const metadata = { alternates: { canonical: '/' } }

export default async function HomePage() {
  const { site, team, services, offers, cases, testimonial, faqs } = await getHomeData()
  const book = bookingHref(site)
  const testimonialPhoto = asMedia(testimonial?.photo)

  return (
    <>
      <JsonLd
        data={{
          '@type': 'ProfessionalService',
          name: site.brand,
          url: siteUrl(),
          description: 'Independent AI and business consultants: a small senior team for AI strategy, business and startup strategy, and technology decisions.',
          ...(site.email && { email: site.email }),
          ...(site.phone && { telephone: site.phone }),
          ...(site.address && { address: site.address }),
          ...(!!site.socials?.length && { sameAs: site.socials.map((s) => s.url) }),
          ...(!!team.length && { employee: team.map((m) => ({ '@type': 'Person', name: m.name, jobTitle: m.title || m.focus })) }),
          ...(!!faqs.length && {
            subjectOf: {
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
            },
          }),
        }}
      />
      <div className="dark">
      <section className="wrap hero">
        <div className="hero-text">
          <p className="kick">Independent AI &amp; business consultants</p>
          <h1 className="h hero-title">A small senior team for your biggest decisions.</h1>
          <p className="lead">
            No account managers, no junior hand-offs. You work directly with the partners who plan your AI, product or
            business strategy — from first question to launch.
          </p>
          <div className="actions">
            <a href={book} className="btn btn-primary" data-track="Book a call">Book a free 30-min call</a>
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
      </div>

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
        <section id="work-with-us" className="dark section">
          <div className="wrap">
            <p className="kick">Work with us</p>
            <h2 className="h h2">Clear engagements, fixed scope.</h2>
            <Offers offers={offers} bookHref={book} />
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
          <p className="more-link"><Link href="/work" className="link-arrow">All case studies →</Link></p>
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

      <CtaBlock />
    </>
  )
}
