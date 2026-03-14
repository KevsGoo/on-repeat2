import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD8w-6Nnq3ervO3oOqVyZ2AxFCpUQCrNN4",
  authDomain: "on-repeat-71de1.firebaseapp.com",
  projectId: "on-repeat-71de1",
  storageBucket: "on-repeat-71de1.firebasestorage.app",
  messagingSenderId: "68094163487",
  appId: "1:68094163487:web:d59278899fe9aa019c732a",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app);