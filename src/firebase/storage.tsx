
// src/firebase/storage.ts
import { decode as atob } from 'base-64';
import * as FileSystem from 'expo-file-system';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { getStorageClient } from './init';

function storage() {
  return getStorageClient();
}

export async function uploadImageAsync(localUri: string, folderName = 'images'): Promise<string> {
  const base64 = await FileSystem.readAsStringAsync(localUri, { encoding: 'base64' });
  const blob = base64ToBlob(base64, 'image/jpeg');
  const filename = `${folderName}/${Date.now()}_${Math.random().toString(36).slice(2, 9)}.jpg`;
  const storageRef = ref(storage(), filename);
  const task = uploadBytesResumable(storageRef, blob, { contentType: 'image/jpeg' });
  return new Promise<string>((resolve, reject) => {
    task.on('state_changed', () => {}, reject, async () => {
      const url = await getDownloadURL(task.snapshot.ref);
      resolve(url);
    });
  });
}

function base64ToBlob(base64: string, type = '') {
  const binary = atob(base64);
  const len = binary.length;
  const u8 = new Uint8Array(len);
  for (let i = 0; i < len; i++) u8[i] = binary.charCodeAt(i);
  return new Blob([u8], { type });
}