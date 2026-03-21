import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCcE26QehVcctGFSyObRYqzLSSlfXlVwaA",
  authDomain: "krishi-bandhu-46832.firebaseapp.com",
  projectId: "krishi-bandhu-46832",
  storageBucket: "krishi-bandhu-46832.firebasestorage.app",
  messagingSenderId: "331909819759",
  appId: "1:331909819759:web:728c90a6d513f85652cc9a",
  measurementId: "G-3KGYYXB6DP"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
