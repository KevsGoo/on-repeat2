import { initializeApp, getApps } from 'firebase/app';
import { getMessaging, getToken } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyD8w-6Nnq3ervO3oOqVyZ2AxFCpUQCrNN4",
  authDomain: "on-repeat-71de1.firebaseapp.com",
  projectId: "on-repeat-71de1",
  storageBucket: "on-repeat-71de1.firebasestorage.app",
  messagingSenderId: "68094163487",
  appId: "1:68094163487:web:d59278899fe9aa019c732a",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const messaging = typeof window !== 'undefined' ? getMessaging(app) : null;

export const requestNotificationPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging!, {
        vapidKey: 'BIqHMlOLh_YbDUXvdaX4pRqpnr8ifzKSUu18wCTqmIC0OeQdzjiPxcDquS2AoXPwfMsVSxR6sbFh97hnHHPf5Qc'
      });
      return token;
    }
    return null;
  } catch {
    return null;
  }
};