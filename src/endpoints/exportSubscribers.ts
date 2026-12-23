import type { Endpoint } from 'payload'

// GET /api/subscribers/export — all newsletter subscribers as a CSV file, for importing into
// a newsletter tool (Resend, Mailchimp, Buttondown…). Staff only.
export const exportSubscribers: Endpoint = {
  path: '/export',
  method: 'get',
  handler: async (req) => {
    if (!req.user) return Response.json({ error: 'Sign in to the admin first.' }, { status: 401 })
    const { docs } = await req.payload.find({
      collection: 'subscribers', limit: 0, pagination: false, depth: 0, sort: 'createdAt', req, overrideAccess: false,
    })
    // Quote every cell, and stop spreadsheet apps from treating a cell as a formula.
    const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`
    const csv = ['email,subscribed_at', ...docs.map((d) => [cell(d.email), cell(d.createdAt)].join(','))].join('\r\n')
    return new Response(csv + '\r\n', {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="subscribers-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    })
  },
}
