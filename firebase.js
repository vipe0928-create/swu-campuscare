import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// Firebase config — SWU CampusCare
const firebaseConfig = {
  apiKey: "AIzaSyB6DA0Si1GSukT6kwUoFhqnMSTjhbVl5Ig",
  authDomain: "swu-campuscare-b3bec.firebaseapp.com",
  projectId: "swu-campuscare-b3bec",
  storageBucket: "swu-campuscare-b3bec.firebasestorage.app",
  messagingSenderId: "976060752919",
  appId: "1:976060752919:web:c83a709f0ecfa372512852"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);