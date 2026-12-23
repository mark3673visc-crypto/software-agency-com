import { addDataAndFileToRequest, type Endpoint } from 'payload'

const isEmail = (v: unknown): v is string =>
  typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

// POST /api/leads/submit — public consultation form.
export const submitLead: Endpoint = {
  path: '/submit',
  method: 'post',
  handler: async (req) => {
    await addDataAndFileToRequest(req)
    const b = (req.data ?? {}) as Record<string, unknown>
    // "website" is a hidden honeypot field: people leave it empty, spam bots fill it in.
    if (b.website) return Response.json({ ok: true }, { status: 201 })

    const lead = {
      name: text(b.name, 120),
      email: text(b.email, 200).toLowerCase(),
      company: text(b.company, 160),
      role: text(b.role, 120),
      country: text(b.country, 80),
      category: text(b.category, 80),
      budget: text(b.budget, 40),
      preferredDate: text(b.date, 20),
      description: text(b.description, 5000),
    }

    const errors: Record<string, string> = {}
    if (!lead.name) errors.name = 'Please enter your name.'
    if (!isEmail(lead.email)) errors.email = 'Please enter a valid email.'
    if (lead.description.length < 10) errors.description = 'Please describe your project (at least 10 characters).'
    if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 })

    const saved = await req.payload.create({ collection: 'leads', data: { ...lead, status: 'new' } })
    req.payload.logger.info(`New consultation request from ${lead.name} <${lead.email}>`)
    return Response.json({ ok: true, id: saved.id }, { status: 201 })
  },
}

// POST /api/subscribers/submit — newsletter sign-up.
export const submitSubscriber: Endpoint = {
  path: '/submit',
  method: 'post',
  handler: async (req) => {
    await addDataAndFileToRequest(req)
    const email = text((req.data as Record<string, unknown> | undefined)?.email, 200).toLowerCase()
    if (!isEmail(email)) return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 })

    const existing = await req.payload.find({ collection: 'subscribers', where: { email: { equals: email } }, limit: 1 })
    if (existing.docs.length) return Response.json({ ok: true, message: "You're already subscribed." })
    await req.payload.create({ collection: 'subscribers', data: { email } })
    return Response.json({ ok: true, message: "Thanks! You're subscribed." }, { status: 201 })
  },
}
