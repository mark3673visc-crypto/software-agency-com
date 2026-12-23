import type { Offer } from '@/payload-types'

export function Offers({ offers, bookHref }: { offers: Offer[]; bookHref: string }) {
  return (
    <div className="offers">
      {offers.map((o) => (
        <article key={o.id} className={`offer${o.highlight ? ' offer-highlight' : ''}`}>
          <p className="offer-meta">{o.duration}</p>
          <h3 className="h offer-name">{o.name}</h3>
          <p className="offer-desc">{o.description}</p>
          {!!o.includes?.length && (
            <ul className="offer-includes">
              {o.includes.map((i) => <li key={i.id ?? i.item}>{i.item}</li>)}
            </ul>
          )}
          <p className="h offer-price">{o.price}</p>
          <a href={bookHref} className={`btn ${o.highlight ? 'btn-navy' : 'btn-dark-outline'} offer-cta`} data-track="Book a call">
            {o.ctaLabel || 'Get in touch'}
          </a>
        </article>
      ))}
    </div>
  )
}
