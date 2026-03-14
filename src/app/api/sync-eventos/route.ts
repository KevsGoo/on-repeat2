import { NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// 1. Inicializamos Firebase solo si no está activo
if (!getApps().length) {
  initializeApp({
    credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!)),
  });
}

const db = getFirestore();

export async function POST() {
  try {
    const apiKey = process.env.TICKETMASTER_API_KEY;
    
    // Cambiamos a búsqueda por keyword para asegurar que traiga eventos de Colombia
    const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&keyword=Colombia&classificationName=music&size=50&sort=date,asc`;
    
    const res = await fetch(url);
    const data = await res.json();
    
    let rawEvents = data._embedded?.events;

    // Si no hay nada, intentamos un segundo filtro por Bogotá
    if (!rawEvents) {
      const fallbackRes = await fetch(`https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&classificationName=music&city=Bogota&size=20`);
      const fallbackData = await fallbackRes.json();
      rawEvents = fallbackData._embedded?.events;
    }

    if (!rawEvents) {
      return NextResponse.json({ success: true, message: 'No hay eventos disponibles', count: 0 });
    }

    const eventos = rawEvents.map((event: any) => ({
      nombre: event.name,
      artista: event._embedded?.attractions?.[0]?.name || event.name,
      lugar: event._embedded?.venues?.[0]?.name || 'Por confirmar',
      ciudad: event._embedded?.venues?.[0]?.city?.name || 'Colombia',
      fecha: event.dates.start.localDate,
      hora: event.dates.start.localTime ? event.dates.start.localTime.slice(0, 5) : 'Por confirmar',
      genero: event.classifications?.[0]?.genre?.name || 'Música',
      lat: parseFloat(event._embedded?.venues?.[0]?.location?.latitude || '4.7110'),
      lng: parseFloat(event._embedded?.venues?.[0]?.location?.longitude || '-74.0721'),
      url: event.url,
      imagen: event.images?.[0]?.url || '',
      source: 'ticketmaster',
      id_externo: event.id,
    }));

    // 2. Guardamos en el Firestore de On Repeat
    const batch = db.batch();
    for (const evento of eventos) {
      const ref = db.collection('eventos').doc(`tm_${evento.id_externo}`);
      batch.set(ref, evento, { merge: true });
    }
    await batch.commit();

    return NextResponse.json({ 
      success: true, 
      message: `✅ ${eventos.length} eventos sincronizados`,
      count: eventos.length 
    });

  } catch (error) {
    // Si sale un error de permisos o de conexión, lo veremos aquí
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}