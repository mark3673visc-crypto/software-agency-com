import Link from 'next/link'

export function Header({ brand, bookHref }: { brand: string; bookHref: string }) {
  return (
    <header className="wrap site-header">
      <Link href="/" className="h brand">{brand}</Link>
      <nav aria-label="Main" className="site-nav">
        <Link href="/#team">Team</Link>
        <Link href="/#work-with-us">Work with us</Link>
        <Link href="/#work">Results</Link>
        <Link href="/#faq">FAQ</Link>
      </nav>
      <a href={bookHref} className="btn btn-primary btn-sm">Book a call</a>
    </header>
  )
}
