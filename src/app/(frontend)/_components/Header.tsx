import Link from 'next/link'

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/insights', label: 'Insights' },
]

export function Header({ brand, bookHref }: { brand: string; bookHref: string }) {
  return (
    <header className="wrap site-header">
      <Link href="/" className="h brand">{brand}</Link>
      <nav aria-label="Main" className="site-nav">
        {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        <Link href="/contact">Contact</Link>
      </nav>
      <a href={bookHref} className="btn btn-primary btn-sm" data-track="Book a call">Book a call</a>
    </header>
  )
}
