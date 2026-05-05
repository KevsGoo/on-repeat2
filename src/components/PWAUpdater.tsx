'use client';

import { useEffect, useState } from 'react';

export default function PWAUpdater() {
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    // Registrar service worker
    navigator.serviceWorker.register('/sw.js')
      .then((reg) => {
        setRegistration(reg);
        console.log('SW registrado:', reg);

        // Verificar actualizaciones periodicamente
        setInterval(() => {
          reg.update();
        }, 60000); // cada 60 segundos

        // Escuchar nuevas versiones
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                setUpdateAvailable(true);
              }
            });
          }
        });
      })
      .catch((error) => {
        console.error('Error al registrar SW:', error);
      });

    // Escuchar mensajes del SW
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'NEW_VERSION_AVAILABLE') {
        setUpdateAvailable(true);
      }
    });

    return () => {
      // Cleanup if needed
    };
  }, []);

  const handleUpdate = () => {
    if (!registration || !registration.waiting) return;

    // Enviar mensaje al SW para saltar waiting
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });

    // Recargar la página
    window.location.reload();
  };

  if (!updateAvailable) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 99999,
        backgroundColor: 'rgba(130, 177, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '16px',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        animation: 'slideUp 0.4s ease-out',
      }}
    >
      <div style={{ color: '#000', fontWeight: 600, fontSize: '14px' }}>
        Nueva versión disponible
      </div>
      <button
        onClick={handleUpdate}
        style={{
          backgroundColor: '#000',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          padding: '8px 16px',
          fontSize: '14px',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Actualizar
      </button>
    </div>
  );
}
