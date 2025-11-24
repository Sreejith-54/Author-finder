// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhMka3abatVPSCx4H-xOi9Ufa7_0upr1g",
  authDomain: "author-finder-be19d.firebaseapp.com",
  projectId: "author-finder-be19d",
  storageBucket: "author-finder-be19d.firebasestorage.app",
  messagingSenderId: "987276294555",
  appId: "1:987276294555:web:11933e64fd9bed193f093e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export {db};