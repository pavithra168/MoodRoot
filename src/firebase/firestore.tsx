
// src/firebase/firestore.ts
import {
    addDoc,
    collection,
    doc,
    getDoc,
    getDocs,
    serverTimestamp,
    setDoc
} from 'firebase/firestore';
import { CropItem, UserProfile } from '../types';
import { getDbClient } from './init';

const db = () => getDbClient();

// users
export async function createOrUpdateUserDoc(uid: string, data: Partial<UserProfile>) {
  const ref = doc(db(), 'users', uid);
  await setDoc(ref, { ...data, updatedAt: serverTimestamp() }, { merge: true });
  return ref;
}
export async function getUserDoc(uid: string): Promise<UserProfile | null> {
  const ref = doc(db(), 'users', uid);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

// recommendations
export async function saveRecommendation(payload: { userId: string; input: string; reply: string; meta?: Record<string, any> }) {
  const ref = collection(db(), 'recommendations');
  const docRef = await addDoc(ref, { ...payload, createdAt: serverTimestamp() });
  return docRef.id;
}

// crops
export async function addCrop(item: Omit<CropItem, 'id' | 'createdAt'>) {
  const col = collection(db(), 'crops');
  const docRef = await addDoc(col, { ...item, createdAt: serverTimestamp() });
  return docRef.id;
}
export async function listCrops(): Promise<CropItem[]> {
  const col = collection(db(), 'crops');
  const snaps = await getDocs(col);
  return snaps.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as CropItem[];
}