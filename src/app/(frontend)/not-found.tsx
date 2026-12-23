import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap section not-found">
      <p className="kick">404</p>
      <h1 className="h page-title">This page doesn&apos;t exist.</h1>
      <p className="lead">The link may be broken, or the page may have moved.</p>
      <div className="actions">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/contact" className="btn btn-outline">Contact us</Link>
      </div>
    </section>
  )
}
