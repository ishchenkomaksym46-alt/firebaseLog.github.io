// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import './components/auth/SignIn'
import './components/auth/LogIn'
import './components/auth/authDetails'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBEHqJLUlF3wd7QThRtFTYhSYfLO_zu_vg",
  authDomain: "fir-9c79a.firebaseapp.com",
  projectId: "fir-9c79a",
  storageBucket: "fir-9c79a.firebasestorage.app",
  messagingSenderId: "1000330718296",
  appId: "1:1000330718296:web:7d92b2c6071e05c5952e2d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)