import { headers } from 'next/headers'
import { auth } from '@/lib/auth'

export async function getCurrentUser() {
  const session = await auth.api.getSession({ headers: await headers() })
  return session?.user ?? null
}

export async function getAdminUser() {
  const currentUser = await getCurrentUser()
  return currentUser?.role === 'admin' ? currentUser : null
}

export async function requireAdmin() {
  const admin = await getAdminUser()
  if (!admin) throw new Error('UNAUTHORIZED')
  return admin
}
