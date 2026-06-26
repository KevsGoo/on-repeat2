import { NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { isAdminAuthed } from '@/lib/admin-auth';

if (!getApps().length) {
  initializeApp({
    credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!)),
  });
}

const db = getFirestore();

async function getCoords(lugar: string, ciudad: string): Promise<{ lat: number; lng: number }> {
  try {
    const query = encodeURIComponent(`${lugar} ${ciudad} Colombia`);
    const res = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${query}.json?access_token=${process.env.NEXT_PUBLIC_MAPBOX_TOKEN}&country=CO&limit=1`
    );
    const data = await res.json();
    if (data.features?.length > 0) {
      const [lng, lat] = data.features[0].center;
      return { lat, lng };
    }
  } catch {}
  return { lat: 4.7110, lng: -74.0721 };
}

export async function POST() {
    if (!(await isAdminAuthed())) {
    return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
  }
  try {
    const apiKey = process.env.SERPAPI_KEY;
    const queries = [
      'ticketmaster+conciertos+colombia',
      'ticketmaster+bogota+conciertos',
      'ticketmaster+medellin+conciertos',
    ];
    const todosEventos: any[] = [];

    for (const query of queries) {
      const res = await fetch(
        `https://serpapi.com/search.json?engine=google_events&q=${query}&location=Colombia&hl=es&gl=co&api_key=${apiKey}`
      );
      const data = await res.json();
      if (data.events_results) todosEventos.push(...data.events_results);
    }

    if (todosEventos.length === 0) {
      return NextResponse.json({ success: false, message: '❌ No se encontraron eventos de Ticketmaster' });
    }

    const batch = db.batch();
    let count = 0;

    for (const evento of todosEventos.slice(0, 30)) {
      const lugar = evento.venue?.name || '';
      const ciudad = evento.venue?.location || 'Bogotá';
      const coords = await getCoords(lugar, ciudad);

      const ref = db.collection('eventos').doc(`tm_${evento.title?.replace(/\s/g, '_').slice(0, 30)}_${count}`);
      batch.set(ref, {
        nombre: evento.title || 'Sin nombre',
        artista: evento.title || 'Sin nombre',
        lugar: lugar || 'Por confirmar',
        ciudad,
        fecha: evento.date?.start_date || 'Por confirmar',
        hora: evento.date?.when?.split(',').pop()?.trim() || 'Por confirmar',
        genero: 'Urbano',
        lat: coords.lat,
        lng: coords.lng,
        imagen: evento.thumbnail || '',
        url: evento.link || '',
        source: 'ticketmaster',
      }, { merge: true });
      count++;
    }

    await batch.commit();

    return NextResponse.json({
      success: true,
      message: `✅ ${count} eventos de Ticketmaster con coordenadas`,
      count,
    });

  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}