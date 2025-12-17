import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyDClhDDYjtEKRpgdHm-3c51lCoUc8a59QI",
  authDomain: "fruit-carriage.firebaseapp.com",
  projectId: "fruit-carriage",
  storageBucket: "fruit-carriage.firebasestorage.app",
  messagingSenderId: "279633581548",
  appId: "1:279633581548:web:d5a1061ce0eeea386ddcc9",
  measurementId: "G-T1SG8CTZ80"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);
