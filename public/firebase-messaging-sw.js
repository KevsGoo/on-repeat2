importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAkOy8BwbdjJx2IGkm5FQzVgmtWq_F75gY",
  authDomain: "on-repeat-notifications.firebaseapp.com",
  projectId: "on-repeat-notifications",
  storageBucket: "on-repeat-notifications.firebasestorage.app",
  messagingSenderId: "882785849403",
  appId: "1:882785849403:web:0a7082010b29a1a8208c1e"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title, body } = payload.notification;
  self.registration.showNotification(title, {
    body,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
  });
});