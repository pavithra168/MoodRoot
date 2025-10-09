// src/firebase/init.ts
import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Database, getDatabase } from "firebase/database";
import { Firestore, getFirestore } from 'firebase/firestore';
import { FirebaseStorage, getStorage } from 'firebase/storage';

let app: FirebaseApp | null = null;
let authClient: Auth | null = null;
let dbClient: Firestore | null = null;
let storageClient: FirebaseStorage | null = null;
let databaseClient: Database | null = null; // Add this line

export function initializeFirebase() {
  if (getApps().length) return;

  // Your actual Firebase config
  const firebaseConfig = {
    apiKey: "AIzaSyD89kNQOFTQQ2st4gp091eOJVgyXOtsklw",
    authDomain: "plantmoodmonitor.firebaseapp.com",
    databaseURL: "https://plantmoodmonitor-default-rtdb.firebaseio.com",
    projectId: "plantmoodmonitor",
    storageBucket: "plantmoodmonitor.appspot.com",
    messagingSenderId: "163205671199",
    appId: "1:163205671199:web:15c71963a586827963282a",
    measurementId: "G-E8EJ5QDXDF"
  };

  app = initializeApp(firebaseConfig);
  authClient = getAuth(app);
  dbClient = getFirestore(app);
  storageClient = getStorage(app);
  databaseClient = getDatabase(app); // Initialize Realtime Database

  console.log('Firebase initialized');
}

export function getAuthClient(): Auth {
  if (!authClient) throw new Error('Firebase not initialized. Call initializeFirebase() first.');
  return authClient;
}

export function getDbClient(): Firestore {
  if (!dbClient) throw new Error('Firebase not initialized. Call initializeFirebase() first.');
  return dbClient;
}

export function getStorageClient(): FirebaseStorage {
  if (!storageClient) throw new Error('Firebase not initialized. Call initializeFirebase() first.');
  return storageClient;
}

export function getDatabaseClient(): Database {
  if (!databaseClient) throw new Error('Firebase not initialized. Call initializeFirebase() first.');
  return databaseClient;
}