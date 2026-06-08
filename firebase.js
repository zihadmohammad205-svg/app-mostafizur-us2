import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase, ref, set, get, push, onValue, remove, update, query, orderByChild, limitToLast } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { getStorage, ref as sRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDriDDwOMv1xxnDvPHAW3PkrvbdUaaurSQ",
  authDomain: "ff-turnament-z.firebaseapp.com",
  projectId: "ff-turnament-z",
  databaseURL: "https://ff-turnament-z-default-rtdb.firebaseio.com",
  storageBucket: "ff-turnament-z.firebasestorage.app",
  messagingSenderId: "881865084692",
  appId: "1:881865084692:web:866d1165680d5f734cbc01",
  measurementId: "G-5EYY9KEMC0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
const storage = getStorage(app);

export { auth, db, storage, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, ref, set, get, push, onValue, remove, update, query, orderByChild, limitToLast, sRef, uploadBytes, getDownloadURL };
