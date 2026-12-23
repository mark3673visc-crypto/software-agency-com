import React from 'react'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { Header } from './_components/Header'
import { PreviewBanner } from './_components/PreviewBanner'
import { Reveal } from './_components/Reveal'
import { Analytics } from './_components/Analytics'
import { noIndex, siteUrl } from '@/siteUrl'
import { Footer } from './_components/Footer'
import { bookingHref, getSite } from './_lib/data'
import './styles.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-heading' })

export async function generateMetadata() {
  const site = await getSite()
  return {
    title: { default: `${site.brand} — ${site.slogan ?? 'AI & business consulting'}`, template: `%s — ${site.brand}` },
    description: 'A small senior team of AI, business and technology consultants. Work directly with the partners.',
    metadataBase: new URL(siteUrl()),
    openGraph: { type: 'website', siteName: site.brand, locale: 'en' },
    twitter: { card: 'summary_large_image' },
    ...(noIndex() && { robots: { index: false, follow: false } }),
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite()
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <PreviewBanner />
        <div className="dark"><Header brand={site.brand} bookHref={bookingHref(site)} /></div>
        <main id="main">{children}</main>
        <Reveal />
        <Analytics />
        <Footer brand={site.brand} tagline={site.tagline} email={site.email} phone={site.phone} address={site.address} socials={site.socials} />
      </body>
    </html>
  )
}
