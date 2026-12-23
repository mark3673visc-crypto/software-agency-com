'use client'

import { useState } from 'react'
import { track } from '../_lib/track'

type Status = { kind: 'idle' | 'sending' | 'sent' } | { kind: 'error'; message: string }

export function ContactForm({ topics }: { topics: string[] }) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus({ kind: 'sending' })
    setErrors({})
    const body = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        track('Enquiry sent')
        return setStatus({ kind: 'sent' })
      }
      if (data.errors) setErrors(data.errors)
      setStatus({ kind: 'error', message: data.errors ? 'Please check the highlighted fields.' : 'Something went wrong. Please try again or email us.' })
    } catch {
      setStatus({ kind: 'error', message: 'Could not reach the server. Please try again or email us.' })
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="form-card" role="status">
        <h2 className="h h3">Thanks — we&apos;ve got it.</h2>
        <p className="body">A partner will reply within one business day to set up a time.</p>
      </div>
    )
  }

  const field = (name: string) => ({ 'aria-invalid': !!errors[name] || undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined })

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" required {...field('name')} />
          {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="email">Work email</label>
          <input id="email" name="email" type="email" autoComplete="email" required {...field('email')} />
          {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="company">Company <span className="muted">(optional)</span></label>
        <input id="company" name="company" autoComplete="organization" />
      </div>
      <div className="form-field">
        <label htmlFor="category">What do you need help with?</label>
        <select id="category" name="category" defaultValue={topics[0]}>
          {topics.map((t) => <option key={t}>{t}</option>)}
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="description">A few words about your project</label>
        <textarea id="description" name="description" rows={5} required {...field('description')} />
        {errors.description && <p id="description-error" className="field-error">{errors.description}</p>}
      </div>
      {/* Honeypot: hidden from people, filled in by spam bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status.kind === 'error' && <p className="field-error" role="alert">{status.message}</p>}
      <button type="submit" className="btn btn-primary btn-lg" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Sending…' : 'Request a call'}
      </button>
    </form>
  )
}
