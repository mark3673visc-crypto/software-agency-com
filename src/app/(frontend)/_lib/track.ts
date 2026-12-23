// Records a goal ("Enquiry sent", "Book a call"…) in whichever analytics tool is loaded, if any.
type AnalyticsWindow = Window & { plausible?: (event: string) => void; umami?: { track?: (event: string) => void } }

export function track(event: string) {
  if (typeof window === 'undefined') return
  const w = window as AnalyticsWindow
  try {
    w.plausible?.(event)
    w.umami?.track?.(event)
  } catch {
    // Analytics must never break the page.
  }
}
