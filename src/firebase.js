import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAZm0KFtIfp82G6ZUnf4TC_5q_2S0Acb-g",
  authDomain: "hackathon-dashboard-e5d9c.firebaseapp.com",
  projectId: "hackathon-dashboard-e5d9c",
  storageBucket: "hackathon-dashboard-e5d9c.firebasestorage.app",
  messagingSenderId: "431732155787",
  appId: "1:431732155787:web:0cfc3cca310b1c3bdc3b8e",
  measurementId: "G-R8X0037D2L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;