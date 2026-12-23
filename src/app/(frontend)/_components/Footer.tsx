import Link from 'next/link'

type Props = {
  brand: string
  tagline?: string | null
  email?: string | null
  phone?: string | null
  address?: string | null
  socials?: { label: string; url: string }[] | null
}

export function Footer({ brand, tagline, email, phone, address, socials }: Props) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="h brand-sm">{brand}</p>
          {tagline && <p className="small muted footer-tagline">{tagline}</p>}
        </div>
        <nav aria-label="Footer" className="footer-col">
          <Link href="/services">Services</Link>
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/insights">Insights</Link>
        </nav>
        <div className="footer-col">
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>}
          {address && <span>{address}</span>}
          {socials?.map((s) => <a key={s.url} href={s.url} rel="noopener noreferrer">{s.label}</a>)}
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {brand}</span>
        <span className="footer-links"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></span>
      </div>
    </footer>
  )
}
