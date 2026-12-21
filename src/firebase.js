// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyByrd0Xc6QTFIDN6N88M-5uRNSzVArLlRU",
  authDomain: "program-execution-simulator.firebaseapp.com",
  projectId: "program-execution-simulator",
  storageBucket: "program-execution-simulator.firebasestorage.app",
  messagingSenderId: "547907278709",
  appId: "1:547907278709:web:58c4076c583121f917a53c",
  measurementId: "G-M8EGPBQH6X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);