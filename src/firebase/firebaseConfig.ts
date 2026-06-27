// src/firebase/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDOyZFJdA-VOCipihNTQJlc1_Pj4fpovmA",
  authDomain: "full-stack-project-1-75674.firebaseapp.com",
  projectId: "full-stack-project-1-75674",
  storageBucket: "full-stack-project-1-75674.firebasestorage.app",
  messagingSenderId: "392059871432",
  appId: "1:392059871432:web:ae241b5194ec921a8f85fd",
  measurementId: "G-JR3W3PZ0QS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");


