import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, adminSessionToken } from '@/lib/admin-auth'

export async function POST(req: NextRequest) {
  const { password } = await req.json()
  const expected = process.env.ADMIN_PASS

  if (!expected) {
    return NextResponse.json(
      { ok: false, error: 'Auth no configurada en el servidor' },
      { status: 500 }
    )
  }

  if (typeof password === 'string' && password === expected) {
    const res = NextResponse.json({ ok: true })
    res.cookies.set(ADMIN_COOKIE, adminSessionToken(expected), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 8,
    })
    return res
  }

  return NextResponse.json({ ok: false }, { status: 401 })
}