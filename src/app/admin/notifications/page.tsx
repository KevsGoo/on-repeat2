'use client';
import { useState } from 'react';


export default function NotificationsPanel() {
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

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

  const sendNotification = async () => {
    if (!title || !body) {
      setStatus('❌ Escribe un título y un mensaje');
      return;
    }
    setLoading(true);
    setStatus('Enviando...');
    try {
      const res = await fetch('/api/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus(data.message);
        setTitle('');
        setBody('');
      } else {
        setStatus(`❌ ${data.error}`);
      }
    } catch {
      setStatus('❌ Error de conexión');
    }
    setLoading(false);
  };

  if (!auth) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="w-full max-w-sm space-y-6 p-8 bg-zinc-900 rounded-2xl border border-zinc-700">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-1">🔒 Admin</h1>
            <p className="text-gray-400 text-sm">Panel privado de On Repeat</p>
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
          <button
            onClick={handleLogin}
            className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition"
          >
            Entrar
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold mb-2">Panel de Notificaciones</h1>
      <p className="text-gray-400 mb-10">Envía notificaciones push a todos los suscriptores de On Repeat</p>
      <div className="max-w-xl space-y-6">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Título</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej: Nuevo video de Bad Bunny 🎵"
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Mensaje</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Ej: Ya está disponible la cobertura del concierto en Medellín"
            rows={4}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white resize-none"
          />
        </div>
        <button
          onClick={sendNotification}
          disabled={loading}
          className="w-full bg-white text-black font-bold py-4 rounded-lg hover:bg-gray-200 transition disabled:opacity-50"
        >
          {loading ? 'Enviando...' : '🚀 Enviar a todos'}
        </button>
        {status && (
          <p className={`text-center py-3 rounded-lg ${status.includes('✅') ? 'bg-green-900 text-green-300' : status.includes('❌') ? 'bg-red-900 text-red-300' : 'bg-zinc-800 text-gray-300'}`}>
            {status}
          </p>
        )}
      </div>
    </main>
  );
}