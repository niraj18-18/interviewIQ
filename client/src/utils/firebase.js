import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-a639e.firebaseapp.com",
  projectId: "interviewiq-a639e",
  storageBucket: "interviewiq-a639e.firebasestorage.app",
  messagingSenderId: "59535769470",
  appId: "1:59535769470:web:539b0bf30f4c0370c3bd2f"
};

const app = initializeApp(firebaseConfig);

const auth= getAuth(app);

const provider=new GoogleAuthProvider()

export {auth,provider}