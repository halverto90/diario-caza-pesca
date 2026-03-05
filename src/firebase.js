import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyA4VyZwGjwTZq3DYMio9XAGFzV-w2HQ7ho",
    authDomain: "diario-caza-pesca-alb-777.firebaseapp.com",
    projectId: "diario-caza-pesca-alb-777",
    storageBucket: "diario-caza-pesca-alb-777.firebasestorage.app",
    messagingSenderId: "1005429846068",
    appId: "1:1005429846068:web:f8b369f86aece96fd19a61"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
