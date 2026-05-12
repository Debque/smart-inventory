import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUJvHdkhsuvOHwz3lQovhBeSDAFD6hBTU",
  authDomain: "smart-inventory-5d5f1.firebaseapp.com",
  databaseURL: "https://smart-inventory-5d5f1-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "smart-inventory-5d5f1",
  storageBucket: "smart-inventory-5d5f1.firebasestorage.app",
  messagingSenderId: "611851587431",
  appId: "1:611851587431:web:bd997cc97736db5dc1e9c2"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
export const auth = getAuth(app);