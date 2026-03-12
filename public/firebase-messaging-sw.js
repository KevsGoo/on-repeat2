importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyD8w-6Nnq3ervO3oOqVyZ2AxFCpUQCrNN4",
  authDomain: "on-repeat-71de1.firebaseapp.com",
  projectId: "on-repeat-71de1",
  storageBucket: "on-repeat-71de1.firebasestorage.app",
  messagingSenderId: "68094163487",
  appId: "1:68094163487:web:d59278899fe9aa019c732a",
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