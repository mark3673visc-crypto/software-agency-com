import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

// Pages are cached and re-read at most once a minute. When staff save something in the admin,
// refresh the whole site straight away instead. It is a small site, so refreshing every page is cheap.
function refreshSite() {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Seed scripts run outside Next.js, where there is no page cache to refresh.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  refreshSite()
  return doc
}
export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  refreshSite()
  return doc
}
export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  refreshSite()
  return doc
}
