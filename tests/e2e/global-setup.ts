import { request as playwrightRequest, type FullConfig } from '@playwright/test'
import { EDITOR, auth, ensureAdmin, token } from '../helpers/staff'

// Before all tests: an admin (created on an empty database, or given by E2E_ADMIN_*) and a test editor.
// Their tokens reach the test files through environment variables.
export default async function globalSetup(config: FullConfig) {
  const baseURL = config.projects[0].use.baseURL
  const newContext = () => playwrightRequest.newContext({ baseURL })
  const { adminToken, created } = await ensureAdmin(newContext)
  const api = await newContext()
  await api.delete(`/api/users?where[email][equals]=${EDITOR.email}`, { headers: auth(adminToken) })
  const made = await api.post('/api/users', { headers: auth(adminToken), data: { ...EDITOR, role: 'editor' } })
  if (made.status() !== 201) throw new Error(`Could not create the test editor: ${made.status()}`)
  await api.dispose()
  process.env.E2E_ADMIN_TOKEN = adminToken
  process.env.E2E_EDITOR_TOKEN = await token(newContext, EDITOR)
  process.env.E2E_CREATED_ADMIN = created ? '1' : ''
}
