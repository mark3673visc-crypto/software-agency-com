import { expect, test, type Page } from '@playwright/test'

// The public site: every page, link, form, search-engine file and the motion.
const PAGES = ['/', '/services', '/work', '/about', '/insights', '/contact', '/privacy', '/terms']

async function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  return errors
}

test.describe('pages', () => {
  for (const path of PAGES) {
    test(`${path} loads cleanly at phone and desktop width`, async ({ page }) => {
      const errors = await collectErrors(page)
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 900 })
        const res = await page.goto(path)
        expect(res?.status()).toBe(200)
        await expect(page.locator('h1')).toHaveCount(1)
        await expect(page.locator('header nav')).toBeVisible()
        await expect(page.locator('footer')).toBeVisible()
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(overflow, `sideways scrolling at ${width}px`).toBeLessThanOrEqual(0)
      }
      expect(errors).toEqual([])
    })
  }

  test('a published article and case study load', async ({ page }) => {
    await page.goto('/insights')
    await page.locator('.post-title a').first().click()
    await expect(page).toHaveURL(/\/insights\/[a-z0-9-]+$/)
    await expect(page.locator('h1')).toBeVisible()
    await page.goto('/work')
    await page.getByRole('link', { name: /read the case study/i }).first().click()
    await expect(page).toHaveURL(/\/work\/[a-z0-9-]+$/)
    await expect(page.getByRole('heading', { name: 'The challenge' })).toBeVisible()
  })

  test('unknown addresses get the site 404 page', async ({ page }) => {
    for (const path of ['/no-such-page', '/work/no-such-case', '/insights/no-such-article']) {
      const res = await page.goto(path)
      expect(res?.status(), path).toBe(404)
      await expect(page.getByRole('heading', { name: "This page doesn't exist." })).toBeVisible()
    }
  })

  test('every internal link on the site works', async ({ page, request }) => {
    const seen = new Set<string>()
    for (const path of PAGES) {
      await page.goto(path)
      const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
      hrefs.forEach((h) => seen.add(h.split('#')[0] || '/'))
    }
    const broken: string[] = []
    for (const href of seen) {
      const res = await request.get(href)
      if (res.status() >= 400) broken.push(`${href} → ${res.status()}`)
    }
    expect(broken).toEqual([])
  })

  test('header navigation and insights categories work', async ({ page }) => {
    await page.goto('/')
    await page.locator('.site-nav').getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL(/\/about$/)
    await page.locator('.site-nav').getByRole('link', { name: 'Insights' }).click()
    const pill = page.locator('.pill:not(.pill-active)').first()
    const label = await pill.textContent()
    await pill.click()
    await expect(page).toHaveURL(/\?category=/)
    await expect(page.locator('.pill-active')).toHaveText(label!)
    for (const meta of await page.locator('.post-card .case-meta, .post-card .muted').allTextContents()) {
      if (meta.includes('·') || meta.includes('min')) expect(meta).toContain(label!)
    }
  })

  test('FAQ answers open and close', async ({ page }) => {
    await page.goto('/')
    const second = page.locator('.faq').nth(1)
    await expect(second).not.toHaveAttribute('open')
    await second.locator('summary').click()
    await expect(second).toHaveAttribute('open')
    await second.locator('summary').click()
    await expect(second).not.toHaveAttribute('open')
  })
})

test.describe('forms', () => {
  test('contact form explains mistakes, then sends', async ({ page }) => {
    await page.goto('/contact')
    await page.getByRole('button', { name: 'Request a call' }).click()
    await expect(page.locator('#name-error')).toBeVisible()
    await expect(page.locator('#email-error')).toBeVisible()
    await page.fill('#name', 'E2E Visitor')
    await page.fill('#email', 'visitor@e2e.test')
    await page.fill('#company', 'E2E Co')
    await page.fill('#description', 'We would like help planning an AI roadmap.')
    await page.getByRole('button', { name: 'Request a call' }).click()
    await expect(page.getByRole('status')).toContainText("we've got it")
  })

  test('newsletter sign-up, and signing up twice', async ({ page }) => {
    const email = `reader-${Date.now()}@e2e.test`
    for (const expected of [/subscribed|thanks/i, /already subscribed/i]) {
      await page.goto('/insights')
      await page.fill('#newsletter-email', email)
      await page.getByRole('button', { name: 'Subscribe' }).click()
      await expect(page.getByRole('status')).toHaveText(expected)
    }
  })

  test('form endpoints reject bad input', async ({ request }) => {
    const bad = await request.post('/api/leads/submit', { data: { name: '', email: 'not-an-email', description: 'short' } })
    expect(bad.status()).toBe(400)
    const errors = (await bad.json()).errors
    expect(Object.keys(errors)).toEqual(expect.arrayContaining(['name', 'email', 'description']))
    expect((await request.post('/api/subscribers/submit', { data: { email: 'nope' } })).status()).toBe(400)
  })
})

test.describe('search engines and sharing', () => {
  test('robots.txt and sitemap.xml', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toMatch(/Disallow: \/admin/)
    expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/)
    const sitemap = await (await request.get('/sitemap.xml')).text()
    for (const p of ['/services', '/work', '/about', '/insights', '/contact', '/privacy']) expect(sitemap).toContain(`${p}</loc>`)
    expect(sitemap).toMatch(/\/work\/[a-z0-9-]+<\/loc>/)
    expect(sitemap).toMatch(/\/insights\/[a-z0-9-]+<\/loc>/)
  })

  test('pages have titles, descriptions, canonical addresses and share images', async ({ page, request }) => {
    for (const path of ['/', '/about', '/services', '/contact']) {
      await page.goto(path)
      await expect(page).toHaveTitle(/NEXORA|—/)
      expect(await page.locator('meta[name="description"]').getAttribute('content')).toBeTruthy()
      expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toMatch(new RegExp(`${path === '/' ? '' : path}$`))
      const image = await page.locator('meta[property="og:image"]').getAttribute('content')
      const res = await request.get(new URL(image!).pathname + new URL(image!).search)
      expect(res.status()).toBe(200)
      expect(res.headers()['content-type']).toBe('image/png')
    }
  })

  test('structured data is valid JSON', async ({ page }) => {
    await page.goto('/')
    const home = await page.locator('script[type="application/ld+json"]').textContent()
    expect(JSON.parse(home!)['@type']).toBe('ProfessionalService')
    await page.goto('/insights')
    await page.locator('.post-title a').first().click()
    const article = await page.locator('script[type="application/ld+json"]').textContent()
    expect(JSON.parse(article!)['@type']).toBe('Article')
  })
})

test.describe('motion', () => {
  test('content below the fold appears as it scrolls into view', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(500)
    expect(await page.locator('.reveal').count()).toBeGreaterThan(0)
    for (let y = 0; y < 10000; y += 400) {
      await page.evaluate((top) => window.scrollTo(0, top), y)
      await page.waitForTimeout(80)
    }
    await expect(page.locator('.reveal')).toHaveCount(0, { timeout: 5000 })
    const hidden = await page.locator('main *').evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity === '0').length)
    expect(hidden).toBe(0)
  })

  test('nothing is hidden or animated with reduced motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('/')
    await page.waitForTimeout(500)
    await expect(page.locator('.reveal')).toHaveCount(0)
    await context.close()
  })
})
