// Import the functions you need from the SDKs you need
import { initializeApp
} from "firebase/app";
import { getAnalytics
} from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBRJ7TdCaJ4mKe0dJ6h84uQLb0EwFWozII",
  authDomain: "poc-system-setup.firebaseapp.com",
  projectId: "poc-system-setup",
  storageBucket: "poc-system-setup.firebasestorage.app",
  messagingSenderId: "342637190976",
  appId: "1:342637190976:web:d315ffa375af447fc2e4a5",
  measurementId: "G-YZ59L0C289"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);