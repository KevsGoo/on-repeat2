import { NextRequest, NextResponse } from 'next/server'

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
    return NextResponse.json({ ok: true })
  }

  return NextResponse.json({ ok: false }, { status: 401 })
}