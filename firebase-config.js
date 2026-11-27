
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAu2fBI1B0myVh_Oew57LnnURQjg6CWjGM",
  authDomain: "areez-d995.firebaseapp.com",
  projectId: "areez-d995",
  storageBucket: "areez-d995.firebasestorage.app",
  messagingSenderId: "387731764802",
  appId: "1:387731764802:web:938d05dd4801e054d51fdb"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
