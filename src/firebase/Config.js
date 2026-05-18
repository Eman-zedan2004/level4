// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvVV8v4ayADysADIRIJkfIbuhjdDZuKy8",
  authDomain: "third-app-2894d.firebaseapp.com",
  projectId: "third-app-2894d",
  storageBucket: "third-app-2894d.firebasestorage.app",
  messagingSenderId: "860442094797",
  appId: "1:860442094797:web:7830c7d91398cc1f9c8d84"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);