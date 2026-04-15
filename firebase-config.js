// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// ✅ ADD THESE IMPORTS
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBM-J7s0jqkO0kl3e3qbt1MPWTMIq0nVK4",
  authDomain: "chat-app-using-firebase-ed17e.firebaseapp.com",
  projectId: "chat-app-using-firebase-ed17e",
  storageBucket: "chat-app-using-firebase-ed17e.firebasestorage.app",
  messagingSenderId: "910316902968",
  appId: "1:910316902968:web:08af34c6f526cec77d24cd",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const database = getFirestore(app);
