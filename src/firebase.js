// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtrRIubp9f0lKDz0g7TYpD0wlZTZalCZg",
  authDomain: "house-building-39172.firebaseapp.com",
  projectId: "house-building-39172",
  storageBucket: "house-building-39172.firebasestorage.app",
  messagingSenderId: "97498623299",
  appId: "1:97498623299:web:c95df051a8689ad88113f6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
export {auth}