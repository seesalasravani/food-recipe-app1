// src/firebase/config.js
// ─────────────────────────────────────────────────────────────────
//  STEP 1 ▸ Go to https://console.firebase.google.com
//  STEP 2 ▸ Create a new project
//  STEP 3 ▸ Add a Web App  →  copy the firebaseConfig object below
//  STEP 4 ▸ Enable Authentication → Email/Password
//  STEP 5 ▸ Create a Firestore Database (start in test mode)
// ─────────────────────────────────────────────────────────────────
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_AUTH_DOMAIN",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_STORAGE_BUCKET",
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
//   appId: "YOUR_APP_ID",
// };

// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app);
// export default app;
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-Fj1Wlky2glgpLv6E-urRmqL8cquqBXs",
  authDomain: "foodie-express-18579.firebaseapp.com",
  projectId: "foodie-express-18579",
  storageBucket: "foodie-express-18579.firebasestorage.app",
  messagingSenderId: "1086420029333",
  appId: "1:1086420029333:web:b5ac28e34f20bde935309c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;