import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getAuth, type Auth } from 'firebase/auth';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
let app: FirebaseApp;
if (typeof window !== 'undefined') {
  // Check if Firebase is already initialized
  if (!firebaseConfig.apiKey) {
    console.warn('Firebase configuration is missing. Please set environment variables.');
  } else {
    app = initializeApp(firebaseConfig);
  }
} else {
  // Server-side initialization
  if (!global.__firebaseApp) {
    if (!firebaseConfig.apiKey) {
      console.warn('Firebase configuration is missing. Please set environment variables.');
    } else {
      app = initializeApp(firebaseConfig);
      global.__firebaseApp = app;
    }
  } else {
    app = global.__firebaseApp;
  }
}

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;