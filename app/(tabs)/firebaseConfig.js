// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD89kNQOFTQQ2st4gp091eOJVgyXOtsklw",
  authDomain: "plantmoodmonitor.firebaseapp.com",
  projectId: "plantmoodmonitor",
  databaseURL: "https://plantmoodmonitor-default-rtdb.firebaseio.com",
  storageBucket: "plantmoodmonitor.firebasestorage.app",
  messagingSenderId: "163205671199",
  appId: "1:163205671199:web:15c71963a586827963282a",
  measurementId: "G-E8EJ5QDXDF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database= getDatabase(app);

export { database };

