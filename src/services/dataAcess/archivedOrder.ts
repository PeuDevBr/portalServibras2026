/* eslint-disable @typescript-eslint/no-explicit-any */
import { collection, doc, getDocs, query, setDoc } from 'firebase/firestore'

import { db } from '@/firebase.Config'

const dbCollection = 'archivedOrders'

export async function setArchivedOrdersAcess(body: any, id: string) {
  const response = await setDoc(doc(db, dbCollection, id), body)

  return response
}

export async function getArchivedOrdersAcess() {
  const q = query(collection(db, dbCollection))
  const response = await getDocs(q)

  const requisitions: any[] = []

  response.forEach((doc) => {
    requisitions.push(doc.data())
  })

  return requisitions
}
