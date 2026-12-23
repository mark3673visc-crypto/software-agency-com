import type { Access } from 'payload'

// Anyone can read published content; only signed-in staff can change it.
export const anyone: Access = () => true
export const staff: Access = ({ req }) => Boolean(req.user)
