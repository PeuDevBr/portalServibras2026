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

const dbCollection = "services";
const storage = getStorage();

export async function addServicesAcess(body: any) {
  const response = await addDoc(collection(db, dbCollection), body);

  return response;
}

export async function setServicesAcess(body: any, id: string) {
  const response = await setDoc(doc(db, dbCollection, id), body);

  return response;
}

export async function updateServicesAcess(body: any, id: string) {
  const response = await updateDoc(doc(db, dbCollection, id), body);

  return response;
}

export async function deleteServicesAcess(id: string) {
  const orderToDeleteDoc = doc(db, dbCollection, id);
  const fileToDeleteRef = ref(storage, `orders/${id}`);

  const response = await deleteDoc(orderToDeleteDoc);
  deleteObject(fileToDeleteRef);

  return response;
}

export async function getServicesAcess() {
  const q = query(collection(db, dbCollection));
  const response = await getDocs(q);

  const requisitions: any[] = [];

  response.forEach((doc) => {
    requisitions.push(doc.data());
  });

  return requisitions;
}
