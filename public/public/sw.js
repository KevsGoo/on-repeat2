self.addEventListener('push', function(event) {
  if (!event.data) return;
  
  const data = event.data.json();
  const title = data.title || 'On Repeat';
  const options = {
    body: data.body || '',
    icon: data.icon || '/icon-192.png',
    badge: '/icon-192.png',
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('https://www.onrepeat.com.co')
  );
});