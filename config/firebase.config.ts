// Import the functions you need from the SDKs you need
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAaRmni6R2e_qYRe4ynmLGNqWBuNQb6lKg",
  authDomain: "chatapp-1e8db.firebaseapp.com",
  projectId: "chatapp-1e8db",
  storageBucket: "chatapp-1e8db.firebasestorage.app",
  messagingSenderId: "27319902980",
  appId: "1:27319902980:web:958915faf6d04a12082651",
  measurementId: "G-KNFW0EJW22"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export {
  app, auth, db
};
