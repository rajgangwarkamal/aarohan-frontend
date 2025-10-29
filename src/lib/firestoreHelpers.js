import { db } from "./firebaseClient";
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  where,
  query,
} from "firebase/firestore";

/** Convert selected file to base64 string */
export async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
  });
}

/** Add new document */
export async function addData(collectionName, data) {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: new Date(),
  });
  return docRef.id;
}

/** Fetch all documents (optionally filtered) */
export async function getAllData(collectionName, filter = null) {
  const col = collection(db, collectionName);
  let q = col;
  if (filter?.field) {
    q = query(col, where(filter.field, "==", filter.value));
  }
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Fetch one */
export async function getData(collectionName, id) {
  const snap = await getDoc(doc(db, collectionName, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/** Update doc */
export async function updateData(collectionName, id, data) {
  await updateDoc(doc(db, collectionName, id), data);
}

/** Delete doc */
export async function deleteData(collectionName, id) {
  await deleteDoc(doc(db, collectionName, id));
}
