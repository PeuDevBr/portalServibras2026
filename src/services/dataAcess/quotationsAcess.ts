/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { deleteObject, getStorage, ref } from "firebase/storage";

import { db } from "@/firebase.Config";

const dbCollection = "quotations";
const storage = getStorage();

export async function addQuotationsAcess(body: any) {
  const response = await addDoc(collection(db, dbCollection), body);

  return response;
}

export async function setQuotationsAcess(body: any, id: string) {
  const response = await setDoc(doc(db, dbCollection, id), body);

  return response;
}

export async function updateQuotationsAcess(body: any, id: string) {
  const response = await updateDoc(doc(db, dbCollection, id), body);

  return response;
}

export async function deleteQuotationsAcess(id: string) {
  const quotationToDeleteDoc = doc(db, dbCollection, id);
  const fileToDeleteRef = ref(storage, `quotetions/${id}`);

  const response = await deleteDoc(quotationToDeleteDoc);
  deleteObject(fileToDeleteRef);

  return response;
}

export async function getQuotationsAcess() {
  const q = query(collection(db, dbCollection));
  const response = await getDocs(q);

  const requisitions: any[] = [];

  response.forEach((doc) => {
    requisitions.push(doc.data());
  });

  return requisitions;
}
