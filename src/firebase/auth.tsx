
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
    User,
} from 'firebase/auth';
import { createOrUpdateUserDoc } from './firestore';
import { getAuthClient } from './init';

export async function register(email: string, password: string, displayName?: string): Promise<User> {
  const auth = getAuthClient();
  const res = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) await updateProfile(res.user, { displayName });
  await createOrUpdateUserDoc(res.user.uid, {
    uid: res.user.uid,
    email: res.user.email ?? undefined,
    displayName: displayName ?? res.user.displayName ?? undefined,
    createdAt: new Date(),
  });
  return res.user;
}

export async function login(email: string, password: string): Promise<User> {
  const auth = getAuthClient();
  const res = await signInWithEmailAndPassword(auth, email, password);
  return res.user;
}

export async function logout(): Promise<void> {
  const auth = getAuthClient();
  return signOut(auth);
}

export function onAuthChange(cb: (u: User | null) => void) {
  const auth = getAuthClient();
  return onAuthStateChanged(auth, cb);
}