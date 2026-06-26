import { cookies } from 'next/headers'
import { createHash } from 'crypto'

export const ADMIN_COOKIE = 'admin_session'

export function adminSessionToken(secret: string) {
  return createHash('sha256').update(`onrepeat:${secret}`).digest('hex')
}

export async function isAdminAuthed(): Promise<boolean> {
  const expected = process.env.ADMIN_PASS
  if (!expected) return false
  const store = await cookies()
  const token = store.get(ADMIN_COOKIE)?.value
  return !!token && token === adminSessionToken(expected)
}