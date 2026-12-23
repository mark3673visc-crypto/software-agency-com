import { describe, expect, it, vi } from 'vitest'
import { sendLeadEmails } from '@/email/leadEmails'

// The emails sent for a new enquiry, checked without a database or mail server.
function run(doc: Record<string, unknown>, site: Record<string, unknown>, operation = 'create') {
  const sendEmail = vi.fn().mockResolvedValue({})
  const logger = { warn: vi.fn(), error: vi.fn() }
  const req = { payload: { findGlobal: vi.fn().mockResolvedValue(site), sendEmail, logger } }
  const hook = sendLeadEmails as unknown as (args: Record<string, unknown>) => Promise<unknown>
  return hook({ doc: { id: 7, ...doc }, operation, req }).then(() => ({ sendEmail, logger }))
}

const lead = { name: 'Jane Doe', email: 'jane@example.com', company: 'Acme <b>Inc</b>', description: 'Help with <script>x</script> AI.' }

describe('new-enquiry emails', () => {
  it('alerts the team with the details, and replies go to the visitor', async () => {
    const { sendEmail } = await run(lead, { brand: 'NEXORA', leadAlertTo: 'a@firm.test, b@firm.test', email: 'hello@firm.test' })
    const alert = sendEmail.mock.calls[0][0]
    expect(alert.to).toEqual(['a@firm.test', 'b@firm.test'])
    expect(alert.replyTo).toBe('jane@example.com')
    expect(alert.subject).toBe('New enquiry: Jane Doe (Acme <b>Inc</b>)')
    expect(alert.text).toContain('Message: Help with <script>x</script> AI.')
    expect(alert.html).toContain('/admin/collections/leads/7')
    // Visitor text is escaped in the HTML version.
    expect(alert.html).toContain('Acme &lt;b&gt;Inc&lt;/b&gt;')
    expect(alert.html).not.toContain('<script>')
  })

  it('falls back to the contact email when no alert address is set', async () => {
    const { sendEmail } = await run(lead, { brand: 'NEXORA', email: 'hello@firm.test' })
    expect(sendEmail.mock.calls[0][0].to).toEqual(['hello@firm.test'])
  })

  it('confirms to the visitor without repeating what they typed', async () => {
    const { sendEmail } = await run({ ...lead, name: 'Win http://spam.example now' }, { brand: 'NEXORA', email: 'hello@firm.test' })
    const reply = sendEmail.mock.calls[1][0]
    expect(reply.to).toBe('jane@example.com')
    expect(reply.replyTo).toBe('hello@firm.test')
    expect(reply.text).toMatch(/^Hi Win,/)
    expect(reply.text + reply.html).not.toContain('spam.example')
    expect(reply.text).not.toContain('Help with')
  })

  it('uses the custom confirmation message, or sends none when switched off', async () => {
    const custom = await run(lead, { brand: 'NEXORA', email: 'hello@firm.test', autoReplyMessage: 'Back on Monday.' })
    expect(custom.sendEmail.mock.calls[1][0].text).toContain('Back on Monday.')
    const off = await run(lead, { brand: 'NEXORA', email: 'hello@firm.test', autoReply: false })
    expect(off.sendEmail).toHaveBeenCalledTimes(1)
  })

  it('only runs for new enquiries, and a mail failure is logged, not thrown', async () => {
    const update = await run(lead, { email: 'hello@firm.test' }, 'update')
    expect(update.sendEmail).not.toHaveBeenCalled()
    const sendEmail = vi.fn().mockRejectedValue(new Error('smtp down'))
    const logger = { warn: vi.fn(), error: vi.fn() }
    const hook = sendLeadEmails as unknown as (args: Record<string, unknown>) => Promise<unknown>
    await expect(hook({ doc: { id: 1, ...lead }, operation: 'create', req: { payload: { findGlobal: async () => ({ email: 'hello@firm.test' }), sendEmail, logger } } })).resolves.toBeTruthy()
    expect(logger.error).toHaveBeenCalledTimes(2)
  })
})
