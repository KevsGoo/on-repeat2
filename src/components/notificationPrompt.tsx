'use client';
import { useState, useEffect } from 'react';

export default function NotificationPrompt() {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (
        typeof Notification !== 'undefined' &&
        Notification.permission === 'default' &&
        'serviceWorker' in navigator &&
        'PushManager' in window
      ) {
        setShow(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = async () => {
    setLoading(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        setShow(false);
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      });

      await fetch('/api/save-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription),
      });

      setAccepted(true);
      setTimeout(() => setShow(false), 2000);
    } catch (err) {
      console.error('Error activando notificaciones:', err);
      setShow(false);
    }
    setLoading(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-2xl">
        {accepted ? (
          <p className="text-center text-green-400 font-semibold">
            ✅ ¡Notificaciones activadas!
          </p>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🎵</span>
              <h3 className="text-white font-bold text-lg">On Repeat</h3>
            </div>
            <p className="text-gray-400 text-sm mb-5">
              Activa las notificaciones para ser el primero en enterarte de nuevos conciertos, videos y contenido exclusivo.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShow(false)}
                className="flex-1 py-3 rounded-xl border border-zinc-600 text-gray-400 text-sm hover:border-zinc-400 transition"
              >
                Ahora no
              </button>
              <button
                onClick={handleAccept}
                disabled={loading}
                className="flex-1 py-3 rounded-xl bg-white text-black font-bold text-sm hover:bg-gray-200 transition disabled:opacity-50"
              >
                {loading ? 'Activando...' : '🔔 Activar'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}