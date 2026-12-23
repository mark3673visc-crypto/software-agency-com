import { draftMode } from 'next/headers'

// The "Exit preview" button in the preview banner.
export async function POST(request: Request) {
  ;(await draftMode()).disable()
  const back = new URL(request.url).searchParams.get('path') || '/'
  return new Response(null, { status: 303, headers: { Location: back.startsWith('/') && !back.startsWith('//') ? back : '/' } })
}
