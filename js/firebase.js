// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBsEGd6N69AOOxG54EFBWT6aBeek_SkS_A",
  authDomain: "isc-card-attendances.firebaseapp.com",
  projectId: "isc-card-attendances",
  storageBucket: "isc-card-attendances.firebasestorage.app",
  messagingSenderId: "447662696671",
  appId: "1:447662696671:web:d446404030d33c5264a16a",
  measurementId: "G-N0FMDZT6DS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);