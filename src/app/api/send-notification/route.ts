import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { GoogleAuth } from 'google-auth-library';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { title, body } = await request.json();

    const { data: tokens, error } = await supabase
      .from('notification_tokens')
      .select('token');

    if (error) throw error;
    if (!tokens || tokens.length === 0) {
      return NextResponse.json({ success: false, error: 'No hay suscriptores' });
    }

    const accessToken = await getAccessToken();
    let successCount = 0;
    let failCount = 0;
    const invalidTokens: string[] = [];

    for (const { token } of tokens) {
      try {
        const response = await fetch(
          `https://fcm.googleapis.com/v1/projects/on-repeat-71de1/messages:send`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              message: {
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
              },
            }),
          }
        );

        const responseData = await response.json();
        console.log('FCM response:', JSON.stringify(responseData));

        if (response.ok) {
          successCount++;
        } else {
          failCount++;
          if (
            responseData?.error?.status === 'INVALID_ARGUMENT' ||
            responseData?.error?.status === 'NOT_FOUND' ||
            responseData?.error?.details?.[0]?.errorCode === 'UNREGISTERED'
          ) {
            invalidTokens.push(token);
          }
        }
      } catch (err) {
        console.error('Error enviando a token:', err);
        failCount++;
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
      message: `✅ Enviado a ${successCount} de ${tokens.length} suscriptores`,
      failCount,
    });

  } catch (error) {
    console.error('Error general:', String(error));
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

async function getAccessToken(): Promise<string> {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!);

  const auth = new GoogleAuth({
    credentials: serviceAccount,
    scopes: ['https://www.googleapis.com/auth/firebase.messaging'],
  });

  const client = await auth.getClient();
  const tokenResponse = await client.getAccessToken();
  return tokenResponse.token!;
}