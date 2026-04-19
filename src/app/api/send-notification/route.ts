import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import webpush from 'web-push';

webpush.setVapidDetails(
  process.env.VAPID_EMAIL!,
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { title, body } = await request.json();

    const { data: subscriptions, error } = await supabase
      .from('notification_tokens')
      .select('*');

    if (error) throw error;
    if (!subscriptions || subscriptions.length === 0) {
      return NextResponse.json({ success: false, error: 'No hay suscriptores' });
    }

    let successCount = 0;
    let failCount = 0;
    const invalidIds: string[] = [];

    for (const sub of subscriptions) {
      try {
        const pushSubscription = JSON.parse(sub.token);
        await webpush.sendNotification(
          pushSubscription,
          JSON.stringify({ title, body, icon: '/icon-192.png' })
        );
        successCount++;
      } catch (err: any) {
        failCount++;
        if (err.statusCode === 410 || err.statusCode === 404) {
          invalidIds.push(sub.id);
        }
      }
    }

    if (invalidIds.length > 0) {
      await supabase
        .from('notification_tokens')
        .delete()
        .in('id', invalidIds);
    }

    return NextResponse.json({
      success: true,
      message: `✅ Enviado a ${successCount} de ${subscriptions.length} suscriptores`,
      failCount,
    });

  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}