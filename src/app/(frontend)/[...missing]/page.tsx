import { notFound } from 'next/navigation'

// Any address that matches no page lands here, so it gets the site's own 404 page (not-found.tsx).
export default function Missing() {
  notFound()
}
