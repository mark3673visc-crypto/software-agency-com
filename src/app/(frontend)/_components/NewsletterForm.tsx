'use client'

import { useState } from 'react'
import { track } from '../_lib/track'

export function NewsletterForm() {
  const [state, setState] = useState<{ kind: 'idle' | 'sending' | 'done' | 'error'; message?: string }>({ kind: 'idle' })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState({ kind: 'sending' })
    const email = new FormData(e.currentTarget).get('email')
    try {
      const res = await fetch('/api/subscribers/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) track('Newsletter signup')
      setState(res.ok ? { kind: 'done', message: data.message } : { kind: 'error', message: data.error || 'Something went wrong.' })
    } catch {
      setState({ kind: 'error', message: 'Could not reach the server. Please try again.' })
    }
  }

  return (
    <div className="newsletter">
      <div>
        <h2 className="h h3 newsletter-title">Get new articles by email</h2>
        <p className="body">One short email when we publish something worth reading. No spam.</p>
      </div>
      {state.kind === 'done' ? (
        <p className="body" role="status"><strong>{state.message}</strong></p>
      ) : (
        <form onSubmit={onSubmit} className="newsletter-form" noValidate>
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
          <button type="submit" className="btn btn-primary" disabled={state.kind === 'sending'}>
            {state.kind === 'sending' ? 'Subscribing…' : 'Subscribe'}
          </button>
          {state.kind === 'error' && <p className="field-error" role="alert">{state.message}</p>}
        </form>
      )}
    </div>
  )
}
