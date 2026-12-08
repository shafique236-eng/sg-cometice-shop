// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAOrW9aaL7kvLcKus5OF4mb6zy5mWkd3k8",
  authDomain: "sg-hayat.firebaseapp.com",
  projectId: "sg-hayat",
  storageBucket: "sg-hayat.firebasestorage.app",
  messagingSenderId: "955072538299",
  appId: "1:955072538299:web:98a7c79394f1858fdc2b9e",
  measurementId: "G-ZKDYG7VLBQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);