import { draftMode } from 'next/headers'
import { getClient } from '../_lib/data'

// Opened by the admin's "Preview" button. Signed-in staff get Next.js Draft Mode, which shows
// the latest saved draft of case studies and articles instead of the published version.
const PREVIEWABLE = /^\/(work|insights)\/[a-z0-9][a-z0-9-]*$/

export async function GET(request: Request) {
  const payload = await getClient()
  const { user } = await payload.auth({ headers: request.headers })
  if (!user) return new Response('Sign in to the admin first, then use its Preview button.', { status: 401 })

  const path = new URL(request.url).searchParams.get('path') || ''
  // Only local addresses of previewable pages, so this can't be used to redirect anywhere else.
  if (!PREVIEWABLE.test(path)) return new Response('This page has no preview.', { status: 400 })

  ;(await draftMode()).enable()
  return new Response(null, { status: 307, headers: { Location: path } })
}
