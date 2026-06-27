import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import * as admin from 'firebase-admin';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export async function POST(request: NextRequest) {
  try {
    const { title, body, tokens: specificTokens } = await request.json();

    const { data: allTokens, error } = await supabase
      .from('notification_tokens')
      .select('token');

    if (error) throw error;
    if (!allTokens || allTokens.length === 0) {
      return NextResponse.json({ success: false, error: 'No hay suscriptores' });
    }

    const tokenList = specificTokens
      ? allTokens.filter(t => specificTokens.includes(t.token))
      : allTokens;

    if (tokenList.length === 0) {
      return NextResponse.json({ success: false, error: 'No hay dispositivos seleccionados' });
    }

    let successCount = 0;
    let failCount = 0;
    const invalidTokens: string[] = [];

    for (const { token } of tokenList) {
      try {
        await admin.messaging().send({
          token,
          notification: { title, body },
          webpush: {
            notification: {
              title,
              body,
              icon: '/icon-192.png',
              badge: '/icon-192.png',
            },
          },
        });
        successCount++;
      } catch (err: any) {
        failCount++;
        if (
          err.code === 'messaging/invalid-registration-token' ||
          err.code === 'messaging/registration-token-not-registered'
        ) {
          invalidTokens.push(token);
        }
      }
    }

    if (invalidTokens.length > 0) {
      await supabase
        .from('notification_tokens')
        .delete()
        .in('token', invalidTokens);
    }

    return NextResponse.json({
      success: true,
      message: `✅ Enviado a ${successCount} de ${tokenList.length} dispositivos`,
      failCount,
    });

  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}