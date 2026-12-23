import { request as playwrightRequest, type FullConfig } from '@playwright/test'
import { cleanup } from '../helpers/staff'

// After all tests: remove every lead, subscriber and account the tests made.
export default async function globalTeardown(config: FullConfig) {
  if (!process.env.E2E_ADMIN_TOKEN) return
  const api = await playwrightRequest.newContext({ baseURL: config.projects[0].use.baseURL })
  await cleanup(api, process.env.E2E_ADMIN_TOKEN, process.env.E2E_CREATED_ADMIN === '1')
  await api.dispose()
}
