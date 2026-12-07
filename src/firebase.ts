import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAspxoYtVrQAPyT-GrqrJR0cYfMxU87qQ8",
  authDomain: "los-mas-capaces.firebaseapp.com",
  projectId: "los-mas-capaces",
  storageBucket: "los-mas-capaces.firebasestorage.app",
  messagingSenderId: "723018021923",
  appId: "1:723018021923:web:e0e06cf8ddddd8ac784596"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
