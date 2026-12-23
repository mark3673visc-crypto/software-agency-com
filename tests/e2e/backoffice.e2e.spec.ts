import { expect, test, type APIRequestContext } from '@playwright/test'
import { ADMIN, EDITOR, auth } from '../helpers/staff'

// The admin side: roles, leads, preview, export and instant updates.
// The accounts come from global-setup.ts; global-teardown.ts removes everything afterwards.
test.describe.configure({ mode: 'serial' })

// No cookies ever: requests are anonymous unless they carry a staff token.
let request: APIRequestContext
const adminToken = () => process.env.E2E_ADMIN_TOKEN!
const editorToken = () => process.env.E2E_EDITOR_TOKEN!

test.beforeAll(async ({ playwright, baseURL }) => {
  request = await playwright.request.newContext({ baseURL })
})

test.afterAll(async () => {
  await request.dispose()
})

test('private data needs a staff login', async () => {
  for (const path of ['/api/leads', '/api/subscribers', '/api/users']) {
    expect((await request.get(path)).status(), path).toBeGreaterThanOrEqual(401)
  }
  expect((await request.post('/api/leads', { data: { name: 'x', email: 'x@e2e.test', description: 'direct write attempt' } })).status()).toBe(403)
})

test('editors cannot manage accounts, change site settings or delete leads', async () => {
  const h = auth(editorToken())
  expect((await request.post('/api/users', { headers: h, data: { email: 'x@e2e.test', password: 'x-Passw0rd!' } })).status()).toBe(403)
  const me = (await (await request.get('/api/users/me', { headers: h })).json()).user
  const promoted = await request.patch(`/api/users/${me.id}`, { headers: h, data: { role: 'admin' } })
  expect((await promoted.json()).doc.role).toBe('editor')
  expect((await (await request.get('/api/users', { headers: h })).json()).totalDocs).toBe(1)
  expect((await request.post('/api/globals/site-settings', { headers: h, data: { brand: 'Hacked' } })).status()).toBe(403)

  await request.post('/api/leads/submit', { data: { name: 'Role Check', email: 'roles@e2e.test', description: 'Testing who can delete leads.' } })
  const lead = (await (await request.get('/api/leads?where[email][equals]=roles@e2e.test', { headers: h })).json()).docs[0]
  expect((await request.patch(`/api/leads/${lead.id}`, { headers: h, data: { status: 'contacted' } })).status()).toBe(200)
  expect((await request.delete(`/api/leads/${lead.id}`, { headers: h })).status()).toBe(403)
  expect((await request.delete(`/api/leads/${lead.id}`, { headers: auth(adminToken()) })).status()).toBe(200)
})

test('enquiries are saved with status New, and spam-trap submissions are not', async () => {
  const h = auth(adminToken())
  const ok = await request.post('/api/leads/submit', {
    data: { name: 'Lead Check', email: 'lead@e2e.test', company: 'E2E', description: 'Checking that leads arrive.' },
  })
  expect(ok.status()).toBe(201)
  const saved = (await (await request.get('/api/leads?where[email][equals]=lead@e2e.test', { headers: h })).json()).docs
  expect(saved).toHaveLength(1)
  expect(saved[0].status).toBe('new')

  const spam = await request.post('/api/leads/submit', {
    data: { name: 'Bot', email: 'bot@e2e.test', description: 'Buy cheap things now!!', website: 'http://spam.example' },
  })
  expect(spam.status()).toBe(201)
  expect((await (await request.get('/api/leads?where[email][equals]=bot@e2e.test', { headers: h })).json()).totalDocs).toBe(0)
})

test('subscribers download as CSV for staff only', async () => {
  await request.post('/api/subscribers/submit', { data: { email: 'csv@e2e.test' } })
  expect((await request.get('/api/subscribers/export')).status()).toBe(401)
  const res = await request.get('/api/subscribers/export', { headers: auth(editorToken()) })
  expect(res.status()).toBe(200)
  expect(res.headers()['content-type']).toContain('text/csv')
  expect(await res.text()).toMatch(/^email,subscribed_at\r\n[\s\S]*"csv@e2e\.test"/)
})

test('saved changes show on the site straight away', async () => {
  const h = auth(editorToken())
  const svc = (await (await request.get('/api/services?limit=1&sort=order')).json()).docs[0]
  await request.get('/')
  try {
    await request.patch(`/api/services/${svc.id}`, { headers: h, data: { title: `${svc.title} E2EMARK` } })
    expect(await (await request.get('/')).text()).toContain('E2EMARK')
    expect(await (await request.get('/services')).text()).toContain('E2EMARK')
  } finally {
    await request.patch(`/api/services/${svc.id}`, { headers: h, data: { title: svc.title } })
  }
  expect(await (await request.get('/')).text()).not.toContain('E2EMARK')
})

test('drafts stay private until previewed by staff', async ({ browser, baseURL }) => {
  const draft = (await (await request.get('/api/case-studies?draft=true&where[_status][equals]=draft&limit=1', { headers: auth(adminToken()) })).json()).docs[0]
  test.skip(!draft, 'needs a draft case study (the seed data has several)')
  const path = `/work/${draft.slug}`

  expect((await request.get(path)).status()).toBe(404)
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain(path)
  expect((await request.get(`/preview?path=${path}`, { maxRedirects: 0 })).status()).toBe(401)
  expect((await request.get('/preview?path=https://evil.example', { headers: auth(editorToken()), maxRedirects: 0 })).status()).toBe(400)

  // Staff use the Preview button in the admin, signed in with their browser session.
  const context = await browser.newContext({ baseURL })
  const page = await context.newPage()
  await page.goto('/admin/login')
  await page.fill('#field-email', EDITOR.email)
  await page.fill('#field-password', EDITOR.password)
  await page.click('button[type="submit"]')
  await page.waitForURL(/\/admin$/)
  await page.goto(`/admin/collections/case-studies/${draft.id}`)
  const [tab] = await Promise.all([context.waitForEvent('page'), page.locator('a[href*="/preview?path="]').first().click()])
  await tab.waitForLoadState()
  await expect(tab).toHaveURL(new RegExp(`${path}$`))
  await expect(tab.locator('.preview-banner')).toBeVisible()
  await expect(tab.locator('h1')).toHaveText(draft.title)
  await tab.getByRole('button', { name: 'Exit preview' }).click()
  await expect(tab.locator('.preview-banner')).toHaveCount(0)
  expect((await tab.goto(path))?.status()).toBe(404)
  await context.close()
})

test('the admin dashboard works for staff', async ({ page }) => {
  await page.goto('/admin/login')
  await page.fill('#field-email', ADMIN.email)
  await page.fill('#field-password', ADMIN.password)
  await page.click('button[type="submit"]')
  await page.waitForURL(/\/admin$/)
  for (const [path, heading] of [
    ['/admin/collections/leads', 'Leads'],
    ['/admin/collections/case-studies', 'Case Studies'],
    ['/admin/collections/posts', 'Articles'],
    ['/admin/collections/team', 'Team'],
    ['/admin/collections/users', 'Users'],
    ['/admin/globals/site-settings', 'Site settings'],
  ]) {
    await page.goto(path)
    await expect(page.locator('h1').first(), path).toContainText(new RegExp(heading, 'i'))
  }
  await page.goto('/admin/collections/subscribers')
  await expect(page.getByText('Download all as CSV')).toBeVisible()
  await page.goto('/admin/globals/site-settings')
  await expect(page.getByText('Lead alerts go to')).toBeVisible()
})
