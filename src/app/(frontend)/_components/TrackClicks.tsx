'use client'

import { useEffect } from 'react'
import { track } from '../_lib/track'

// Counts clicks on links marked data-track="…" (the "Book a call" buttons) as analytics goals.
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]')
      if (el?.dataset.track) track(el.dataset.track)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
