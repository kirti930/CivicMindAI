import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyABFv78JdAYLu2wN2ifu2cXGRB95y-6y8U",
  authDomain: "civicmind-ai-8440d.firebaseapp.com",
  projectId: "civicmind-ai-8440d",
  storageBucket: "civicmind-ai-8440d.firebasestorage.app",
  messagingSenderId: "296841245977",
  appId: "1:296841245977:web:442f0f39cc841db4ab8188",
  measurementId: "G-V9HR6E5SF0"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export default app;