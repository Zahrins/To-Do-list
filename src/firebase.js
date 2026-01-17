// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCmWi_C4At1m_HrfXc8-Ri7cuNBqroBfGQ",
  authDomain: "todo-list-55da0.firebaseapp.com",
  projectId: "todo-list-55da0",
  storageBucket: "todo-list-55da0.appspot.com",
  messagingSenderId: "335541385890",
  appId: "1:335541385890:web:98331c3953f8d9a1e235fb",
  measurementId: "G-8DYM8SF3M1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Optionally initialize Analytics (only works in browser environments)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// Example: Export app and add Firestore/Auth if needed
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
export const db = getFirestore(app);
export const auth = getAuth(app);

export { app, analytics };