'use client';
import { useState, useEffect } from 'react';
import { collection, addDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firestore';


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

export default function EventosAdmin() {
  const [auth, setAuth] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({
    nombre: '',
    artista: '',
    lugar: '',
    fecha: '',
    hora: '',
    genero: 'Urbano',
    lat: '',
    lng: '',
  });

  useEffect(() => {
    if (!auth) return;
    const unsub = onSnapshot(collection(db, 'eventos'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Evento));
      setEventos(data);
    });
    return () => unsub();
  }, [auth]);

    const handleLogin = async () => {
    try {
      const res = await fetch('/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pass }),
      });
      if (res.ok) {
        setAuth(true);
        setError('');
      } else {
        setError('❌ Contraseña incorrecta');
      }
    } catch {
      setError('❌ Error de conexión');
    }
  };

  const handleSubmit = async () => {
    if (!form.nombre || !form.artista || !form.lugar || !form.fecha || !form.lat || !form.lng) {
      setStatus('❌ Completa todos los campos');
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, 'eventos'), {
        ...form,
        lat: parseFloat(form.lat),
        lng: parseFloat(form.lng),
      });
      setStatus('✅ Evento agregado exitosamente');
      setForm({ nombre: '', artista: '', lugar: '', fecha: '', hora: '', genero: 'Urbano', lat: '', lng: '' });
    } catch {
      setStatus('❌ Error agregando evento');
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'eventos', id));
  };
  const syncTicketmaster = async () => {
  setSyncing(true);
  setSyncStatus('Sincronizando...');
  try {
    const res = await fetch('/api/sync-eventos', { method: 'POST' });
    const data = await res.json();
    setSyncStatus(data.message);
  } catch {
    setSyncStatus('❌ Error sincronizando');
  }
  setSyncing(false);
};
const syncTuboleta = async () => {
  setSyncing(true);
  setSyncStatus('Sincronizando Tu Boleta...');
  try {
    const res = await fetch('/api/sync-tuboleta', { method: 'POST' });
    const data = await res.json();
    setSyncStatus(data.message);
  } catch {
    setSyncStatus('❌ Error sincronizando');
  }
  setSyncing(false);
};

  if (!auth) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="w-full max-w-sm space-y-6 p-8 bg-zinc-900 rounded-2xl border border-zinc-700">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-1">🔒 Admin</h1>
            <p className="text-gray-400 text-sm">Panel de eventos</p>
          </div>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Contraseña"
            className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white"
          />
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          <button onClick={handleLogin} className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition">
            Entrar
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-2">Panel de Eventos</h1>
      <p className="text-gray-400 mb-8">Agrega y gestiona eventos en el mapa</p>
      <div className="flex items-center gap-4 mb-8">
  <button
    onClick={syncTicketmaster}
    disabled={syncing}
    className="bg-zinc-800 text-white px-6 py-3 rounded-xl hover:bg-zinc-700 transition disabled:opacity-50 flex items-center gap-2"
  >
    {syncing ? '⏳ Sincronizando...' : '🔄 Sync Ticketmaster'}
  </button>
  <button
  onClick={syncTuboleta}
  disabled={syncing}
  className="bg-zinc-800 text-white px-6 py-3 rounded-xl hover:bg-zinc-700 transition disabled:opacity-50"
>
  {syncing ? '⏳ Sincronizando...' : '🎟️ Sync Tu Boleta'}
</button>
  {syncStatus && (
    <p className={`text-sm ${syncStatus.includes('✅') ? 'text-green-400' : syncStatus.includes('❌') ? 'text-red-400' : 'text-gray-400'}`}>
      {syncStatus}
    </p>
  )}
</div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulario */}
        <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4">➕ Nuevo Evento</h2>
          {[
            { key: 'nombre', placeholder: 'Nombre del evento' },
            { key: 'artista', placeholder: 'Artista o banda' },
            { key: 'lugar', placeholder: 'Lugar (ej: Movistar Arena)' },
            { key: 'fecha', placeholder: 'Fecha (ej: 15 Mar 2026)' },
            { key: 'hora', placeholder: 'Hora (ej: 8:00 PM)' },
          ].map(({ key, placeholder }) => (
            <input
              key={key}
              type="text"
              value={form[key as keyof typeof form]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              placeholder={placeholder}
              className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white"
            />
          ))}
          <select
            value={form.genero}
            onChange={(e) => setForm({ ...form, genero: e.target.value })}
            className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white"
          >
            {['Urbano', 'Electrónica', 'Rock', 'Salsa', 'Pop'].map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={form.lat}
              onChange={(e) => setForm({ ...form, lat: e.target.value })}
              placeholder="Latitud (ej: 4.7110)"
              className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white text-sm"
            />
            <input
              type="text"
              value={form.lng}
              onChange={(e) => setForm({ ...form, lng: e.target.value })}
              placeholder="Longitud (ej: -74.0721)"
              className="w-full bg-zinc-800 border border-zinc-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white text-sm"
            />
          </div>
          <p className="text-gray-500 text-xs">💡 Busca el lugar en Google Maps, clic derecho → "¿Qué hay aquí?" para obtener las coordenadas</p>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition disabled:opacity-50"
          >
            {loading ? 'Guardando...' : '🗺️ Agregar al mapa'}
          </button>
          {status && (
            <p className={`text-center py-2 rounded-lg text-sm ${status.includes('✅') ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
              {status}
            </p>
          )}
        </div>

        {/* Lista de eventos */}
        <div>
          <h2 className="text-xl font-bold mb-4">📋 Eventos activos ({eventos.length})</h2>
          {eventos.length === 0 ? (
            <p className="text-gray-500">No hay eventos aún</p>
          ) : (
            <div className="space-y-3">
              {eventos.map(evento => (
                <div key={evento.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-white">{evento.nombre}</h3>
                    <p className="text-gray-400 text-sm">{evento.artista} · {evento.lugar}</p>
                    <p className="text-gray-400 text-sm">{evento.fecha} · {evento.hora}</p>
                    <span className="px-2 py-1 bg-zinc-800 rounded-full text-xs text-gray-300 mt-1 inline-block">{evento.genero}</span>
                  </div>
                  <button
                    onClick={() => handleDelete(evento.id)}
                    className="text-red-400 hover:text-red-300 text-sm ml-4 mt-1"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}