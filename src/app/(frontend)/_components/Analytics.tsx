import Script from 'next/script'
import { TrackClicks } from './TrackClicks'

// Privacy-friendly analytics, switched on by an environment setting: Plausible or Umami.
// Neither uses cookies, so the site needs no cookie banner. With neither set, nothing loads.
export function Analytics() {
  const plausible = process.env.PLAUSIBLE_DOMAIN
  const umami = process.env.UMAMI_WEBSITE_ID
  let script = null
  if (plausible) {
    script = <Script src={process.env.PLAUSIBLE_SRC || 'https://plausible.io/js/script.js'} data-domain={plausible} strategy="afterInteractive" />
  } else if (umami) {
    script = <Script src={process.env.UMAMI_SRC || 'https://cloud.umami.is/script.js'} data-website-id={umami} strategy="afterInteractive" />
  }
  if (!script) return null
  return (
    <>
      {script}
      <TrackClicks />
    </>
  )
}
