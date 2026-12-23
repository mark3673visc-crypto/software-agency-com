// The public address of the site, for links in emails, the sitemap and share previews.
// Netlify sets URL on every deploy; SITE_URL overrides it (for example, to use the custom domain).
export const siteUrl = () => (process.env.SITE_URL || process.env.URL || 'http://localhost:3000').replace(/\/$/, '')

// Set NOINDEX=true on staging, so search engines don't list it next to the real site.
export const noIndex = () => process.env.NOINDEX === 'true'
