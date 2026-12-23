import type { Access, FieldAccess } from 'payload'

// Two staff roles:
// - admin: everything, including staff accounts, site settings and deleting leads
// - editor: content, leads and subscribers, but not accounts or site settings
type Role = 'admin' | 'editor'
const roleOf = (user: unknown): Role | undefined =>
  user && typeof user === 'object' && 'role' in user ? ((user as { role?: Role }).role ?? undefined) : undefined

// Anyone can read published content; only signed-in staff can change it.
export const anyone: Access = () => true
export const staff: Access = ({ req }) => Boolean(req.user)
export const admin: Access = ({ req }) => roleOf(req.user) === 'admin'
export const adminField: FieldAccess = ({ req }) => roleOf(req.user) === 'admin'
// Admins can manage every account; everyone else only their own.
export const adminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (roleOf(req.user) === 'admin') return true
  return { id: { equals: req.user.id } }
}
