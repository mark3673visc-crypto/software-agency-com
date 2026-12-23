import { ContactForm } from '../_components/ContactForm'
import { getClient, getSite } from '../_lib/data'

export const metadata = {
  title: 'Contact', description: 'Book a free 30-minute call with a partner, or send us a message.',
  alternates: { canonical: '/contact' },
}

// Re-read content from Payload at most once a minute.
export const revalidate = 60

export default async function ContactPage() {
  const payload = await getClient()
  const [site, services] = await Promise.all([
    getSite(),
    payload.find({ collection: 'services', sort: 'order', limit: 10, depth: 0 }),
  ])
  return (
    <section className="wrap section contact-page">
      <div className="split-side">
        <p className="kick">Contact</p>
        <h1 className="h h2">Talk to a partner, not a sales team.</h1>
        <p className="lead">
          Tell us a little about what you&apos;re working on. A partner will reply within one business day to set up a free
          30-minute call.
        </p>
        {site.email && <p className="body">Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a></p>}
        {site.bookingUrl && (
          <div className="booking-card">
            <h2 className="h h3">Rather pick a time yourself?</h2>
            <p className="body">Choose a free 30-minute slot in our calendar.</p>
            <div className="actions"><a href={site.bookingUrl} className="btn btn-primary" target="_blank" rel="noopener" data-track="Book a call">Open the calendar</a></div>
          </div>
        )}
        {site.phone && <p className="body">Or call <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a></p>}
      </div>
      <div className="split-main">
        <ContactForm topics={services.docs.map((s) => s.title)} />
      </div>
    </section>
  )
}
