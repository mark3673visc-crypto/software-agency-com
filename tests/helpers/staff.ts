import type { APIRequestContext } from '@playwright/test'

// Test accounts and data use the e2e.test domain, so teardown can find and remove all of it.
export const ADMIN = {
  email: process.env.E2E_ADMIN_EMAIL || 'admin@e2e.test',
  password: process.env.E2E_ADMIN_PASSWORD || 'e2e-Passw0rd!',
}
export const EDITOR = { email: 'editor@e2e.test', password: 'e2e-Passw0rd!' }

type NewContext = () => Promise<APIRequestContext>

// Signs in with a throwaway client, so no login cookie leaks into the requests the tests make:
// every staff request below carries its token explicitly, and every other request is anonymous.
export async function token(newContext: NewContext, user: { email: string; password: string }) {
  const client = await newContext()
  try {
    const res = await client.post('/api/users/login', { data: user })
    if (!res.ok()) throw new Error(`Could not sign in as ${user.email}: ${res.status()}`)
    return (await res.json()).token as string
  } finally {
    await client.dispose()
  }
}

// On an empty database the first account is created through the welcome screen's endpoint.
// Otherwise set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to an existing admin account.
// Returns the admin's token, and whether the tests created that account.
export async function ensureAdmin(newContext: NewContext) {
  const client = await newContext()
  let created = false
  try {
    created = (await client.post('/api/users/first-register', { data: ADMIN })).ok()
  } finally {
    await client.dispose()
  }
  try {
    return { adminToken: await token(newContext, ADMIN), created }
  } catch {
    throw new Error('The database already has accounts: set E2E_ADMIN_EMAIL and E2E_ADMIN_PASSWORD to an admin account.')
  }
}

export const auth = (t: string) => ({ Authorization: `JWT ${t}` })

// Removes everything the tests created. The admin made by ensureAdmin goes last, which returns
// an empty local database to its "create the first account" state. Used by global-teardown.ts.
export async function cleanup(request: APIRequestContext, adminToken: string, createdAdmin: boolean) {
  const h = auth(adminToken)
  for (const collection of ['leads', 'subscribers']) {
    await request.delete(`/api/${collection}?where[email][like]=e2e.test`, { headers: h })
  }
  await request.delete(`/api/users?where[email][equals]=${EDITOR.email}`, { headers: h })
  if (createdAdmin) await request.delete(`/api/users?where[email][equals]=${ADMIN.email}`, { headers: h })
}
