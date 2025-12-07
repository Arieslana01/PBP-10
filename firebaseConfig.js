// Import Firebase SDK
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// KONFIGURASI
const firebaseConfig = {
  apiKey: "AIzaSyAYY1a1kJLsjK8Bkqt93voc-kuSxx8rtoE",
  authDomain: "kahim-aris.firebaseapp.com",
  projectId: "kahim-aris",
  storageBucket: "kahim-aris.firebasestorage.app",
  messagingSenderId: "655219112264",
  appId: "1:655219112264:web:e1babe5964541933a55b7d",
  measurementId: "G-EP1CDP60ZJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export supaya bisa dipakai di file lain
export const auth = getAuth(app);
export const db = getFirestore(app);
