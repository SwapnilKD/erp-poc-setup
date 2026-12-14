// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBARUfHz_-joESa8w1GAqRGryPhibnmOjU",
    authDomain: "erp-poc-6ea61.firebaseapp.com",
    projectId: "erp-poc-6ea61",
    storageBucket: "erp-poc-6ea61.firebasestorage.app",
    messagingSenderId: "138520631595",
    appId: "1:138520631595:web:1110e2975bc6e67d480d6e",
    measurementId: "G-0VB6FELX3P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);