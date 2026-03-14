import { NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

if (!getApps().length) {
  initializeApp({
    credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!)),
  });
}

const db = getFirestore();

export async function POST() {
  try {
    const apiKey = process.env.TICKETMASTER_API_KEY;
    
    const res = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${apiKey}&countryCode=CO&classificationName=music&size=50&sort=date,asc`
    );
    
    const data = await res.json();
    
    if (!data._embedded?.events) {
      return NextResponse.json({ success: true, message: 'No hay eventos disponibles', count: 0 });
    }

    const eventos = data._embedded.events.map((event: any) => ({
      nombre: event.name,
      artista: event._embedded?.attractions?.[0]?.name || event.name,
      lugar: event._embedded?.venues?.[0]?.name || 'Por confirmar',
      ciudad: event._embedded?.venues?.[0]?.city?.name || 'Colombia',
      fecha: new Date(event.dates.start.localDate).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }),
      hora: event.dates.start.localTime ? event.dates.start.localTime.slice(0, 5) : 'Por confirmar',
      genero: 'Urbano',
      lat: parseFloat(event._embedded?.venues?.[0]?.location?.latitude || '4.7110'),
      lng: parseFloat(event._embedded?.venues?.[0]?.location?.longitude || '-74.0721'),
      url: event.url,
      imagen: event.images?.[0]?.url || '',
      source: 'ticketmaster',
      id_externo: event.id,
    }));

    // Guardar en Firestore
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
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}