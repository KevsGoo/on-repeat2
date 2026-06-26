'use client';
import { useEffect, useRef, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firestore';
// eslint-disable-next-line import/default
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

interface Evento {
  id: string;
  nombre: string;
  artista: string;
  lugar: string;
  fecha: string;
  hora: string;
  genero: string;
  lat: number;
  lng: number;
}

export default function MapaEventos() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [eventoSeleccionado, setEventoSeleccionado] = useState<Evento | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'eventos'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Evento));
      setEventos(data);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!mapContainer.current) return;
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [-74.0721, 4.7110],
      zoom: 11,
    });
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');
    return () => map.current?.remove();
  }, []);

  useEffect(() => {
    if (!map.current) return;
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    eventos.forEach((evento) => {
      const el = document.createElement('div');
      el.className = 'evento-marker';
      el.style.cssText = `
        width: 40px;
        height: 40px;
        background: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        cursor: pointer;
        box-shadow: 0 0 20px rgba(255,255,255,0.5);
        border: 2px solid rgba(255,255,255,0.8);
      `;
      el.innerHTML = '🎵';
      el.addEventListener('click', () => setEventoSeleccionado(evento));

      const marker = new mapboxgl.Marker(el)
        .setLngLat([evento.lng, evento.lat])
        .addTo(map.current!);
      markersRef.current.push(marker);
    });
  }, [eventos]);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
    <div className="px-6 pt-8 pb-4 text-center">
     <h1 className="font-bebas text-7xl tracking-wider text-white">EVENTOS EN VIVO</h1>
     <p className="font-archivo text-sm uppercase tracking-[0.3em] text-white/60">Conciertos y eventos musicales en Colombia</p>
    </div>

      {/* Mapa */}
      <div className="relative mx-6 rounded-2xl overflow-hidden" style={{ height: '60vh' }}>
        <div ref={mapContainer} className="w-full h-full" />
        {eventos.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/80">
            <p className="text-gray-400 text-sm">No hay eventos disponibles aún</p>
          </div>
        )}
      </div>

      {/* Card evento seleccionado */}
      {eventoSeleccionado && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 shadow-2xl">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-white font-bold text-lg">{eventoSeleccionado.nombre}</h3>
              <button onClick={() => setEventoSeleccionado(null)} className="text-gray-400 hover:text-white text-xl">✕</button>
            </div>
            <p className="text-gray-300 text-sm mb-1">🎤 {eventoSeleccionado.artista}</p>
            <p className="text-gray-300 text-sm mb-1">📍 {eventoSeleccionado.lugar}</p>
            <p className="text-gray-300 text-sm mb-3">📅 {eventoSeleccionado.fecha} · {eventoSeleccionado.hora}</p>
            <span className="px-3 py-1 bg-zinc-800 rounded-full text-xs text-gray-300">{eventoSeleccionado.genero}</span>
          </div>
        </div>
      )}

      {/* Lista de eventos */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold mb-4">Próximos eventos ({eventos.length})</h2>
        {eventos.length === 0 ? (
          <p className="text-gray-500 text-sm">No hay eventos en esta categoría</p>
        ) : (
          <div className="space-y-3">
            {eventos.map(evento => (
              <div
                key={evento.id}
                onClick={() => setEventoSeleccionado(evento)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 cursor-pointer hover:border-zinc-600 transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-white">{evento.nombre}</h3>
                    <p className="text-gray-400 text-sm">🎤 {evento.artista}</p>
                    <p className="text-gray-400 text-sm">📍 {evento.lugar}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white text-sm font-medium">{evento.fecha}</p>
                    <p className="text-gray-400 text-sm">{evento.hora}</p>
                    <span className="px-2 py-1 bg-zinc-800 rounded-full text-xs text-gray-300 mt-1 inline-block">{evento.genero}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}