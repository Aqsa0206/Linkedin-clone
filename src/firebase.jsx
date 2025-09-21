import firebase from "firebase/compat/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBztsjSpMS_JkEtogmHNqBUj-g-zfloQKc",
  authDomain: "linkedin-clone-d2fb4.firebaseapp.com",
  projectId: "linkedin-clone-d2fb4",
  storageBucket: "linkedin-clone-d2fb4.firebasestorage.app",
  messagingSenderId: "219972219543",
  appId: "1:219972219543:web:ee6fd1066593abbb49afd2"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp)
const auth = getAuth(firebaseApp)

export {db, auth};
/* firebaseApp.firestore(); */