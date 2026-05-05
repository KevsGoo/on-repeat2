// Service Worker para PWA con auto-actualización
const CACHE_NAME = 'on-repeat-v1';
const urlsToCache = [
  '/',
  '/icon-192.png',
  '/icon-512.png',
  '/manifest.json',
  '/globals.css',
];

// Instalación y cacheo inicial
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Activación y limpieza de caches antiguos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Estrategia: Network first, luego cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Si la respuesta es válida, la guardamos en cache
        if (response && response.status === 200 && response.type === 'basic') {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // Si falla la red, usamos el cache
        return caches.match(event.request);
      })
  );
});

// Escuchar mensajes para actualización
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Notificar a los clientes sobre nueva versión
self.addEventListener('install', () => {
  self.skipWaiting();
});

// Avisar a la app cuando hay una nueva versión
let newVersionAvailable = false;
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('?auto-update-check')) {
    // Verificar si hay cambios en el servidor
    event.respondWith(
      fetch(event.request.url.replace('?auto-update-check', ''), { cache: 'no-cache' })
        .then((response) => {
          if (response.status === 200) {
            // Notificar a los clientes
            self.clients.matchAll().then((clients) => {
              clients.forEach((client) => {
                client.postMessage({ type: 'NEW_VERSION_AVAILABLE' });
              });
            });
            newVersionAvailable = true;
          }
          return response;
        })
        .catch(() => {})
    );
  }
});
