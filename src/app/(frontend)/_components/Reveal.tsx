'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Gentle fade-and-rise for content as it scrolls into view.
// Only content that starts below the fold is hidden first, so nothing visible ever flickers,
// and without JavaScript (or with reduced motion turned on) everything simply shows as normal.
const TARGETS = [
  'main .kick', 'main .h2', 'main .section .lead',
  '.services > *', '.offers > *', '.cases > *', '.quote', '.faqs > *', '.cta',
  '.people > *', '.reasons > *', '.step', '.posts > *', '.service-row', '.newsletter', '.clients > *',
].join(', ')

export function Reveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          el.classList.add('in')
          io.unobserve(el)
          // Once it has arrived, drop the reveal classes so hover effects work at their own speed.
          const delay = parseInt(el.style.getPropertyValue('--reveal-delay')) || 0
          window.setTimeout(() => {
            el.classList.remove('reveal', 'in')
            el.style.removeProperty('--reveal-delay')
          }, delay + 800)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const fold = window.innerHeight
    document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
      // Already waiting from an earlier run of this effect (React may run it twice): just watch it again.
      if (el.classList.contains('reveal')) {
        if (!el.classList.contains('in')) io.observe(el)
        return
      }
      if (el.getBoundingClientRect().top < fold) return
      // Siblings in a grid come in one after another, a beat apart.
      const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0
      el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`)
      el.classList.add('reveal')
      io.observe(el)
    })

    return () => io.disconnect()
  }, [pathname])

  return null
}
