import { bookingHref, getSite } from '../_lib/data'

// The "Talk to a partner" block that closes most pages.
export async function CtaBlock({ title = 'Talk to a partner, not a sales team.' }: { title?: string }) {
  const site = await getSite()
  return (
    <section id="contact" className="wrap section">
      <div className="cta">
        <div className="cta-text">
          <h2 className="h cta-title">{title}</h2>
          <p className="lead">
            A free 30-minute call about your idea or challenge. You&apos;ll leave with honest next steps, whether or not
            we work together.
          </p>
        </div>
        <div className="cta-actions">
          <a href={bookingHref(site)} className="btn btn-primary btn-lg" data-track="Book a call">Pick a time</a>
          {site.email && <a href={`mailto:${site.email}`} className="btn btn-outline btn-lg">{site.email}</a>}
        </div>
      </div>
    </section>
  )
}
