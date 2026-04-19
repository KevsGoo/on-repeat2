import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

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
    console.log('Access token obtenido:', accessToken ? 'OK' : 'FALLÓ');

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
          console.error('FCM error para token:', token.slice(0, 20), responseData);
          // Si el token es inválido o no registrado, lo marcamos para eliminar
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

    // Limpiar tokens inválidos de Supabase
    if (invalidTokens.length > 0) {
      await supabase
        .from('notification_tokens')
        .delete()
        .in('token', invalidTokens);
      console.log(`Eliminados ${invalidTokens.length} tokens inválidos`);
    }

    return NextResponse.json({
      success: true,
      message: `✅ Enviado a ${successCount} de ${tokens.length} suscriptores`,
      failCount,
      invalidTokensRemoved: invalidTokens.length,
    });

  } catch (error) {
    console.error('Error general:', error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

async function getAccessToken() {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!);
    const now = Math.floor(Date.now() / 1000);

    const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
    const payload = Buffer.from(JSON.stringify({
      iss: serviceAccount.client_email,
      scope: 'https://www.googleapis.com/auth/firebase.messaging',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })).toString('base64url');

    const { createSign } = await import('crypto');
    const sign = createSign('RSA-SHA256');
    sign.update(`${header}.${payload}`);
    const signature = sign.sign(serviceAccount.private_key, 'base64url');
    const jwt = `${header}.${payload}.${signature}`;

    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
    });

    const tokenData = await tokenResponse.json();
    console.log('Token response:', JSON.stringify(tokenData));
    return tokenData.access_token;
  } catch (err) {
    console.error('Error obteniendo access token:', err);
    throw err;
  }
}