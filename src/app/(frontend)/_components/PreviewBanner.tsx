import { draftMode } from 'next/headers'

export async function PreviewBanner() {
  const { isEnabled } = await draftMode()
  if (!isEnabled) return null
  return (
    <div className="preview-banner" role="status">
      <span>Preview: you&apos;re seeing unpublished drafts. Visitors still see the published version.</span>
      <form method="post" action="/preview/exit">
        <button type="submit" className="btn btn-sm btn-navy">Exit preview</button>
      </form>
    </div>
  )
}
