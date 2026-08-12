import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  updateDoc,
} from 'firebase/firestore'

import { db } from '@/firebase.Config'
const dbProductsCollection = 'products'
const dbLoadDBCollection = 'loadDB'

const webDBRef = doc(db, 'loadDB', 'JeRM5lrLePjgfthnuvK0')

export async function loadWebDataBase() {
  const docSnap = await getDoc(webDBRef)
  const refProductsDB = query(collection(db, dbProductsCollection))

  let localDBVersion = localStorage.getItem('localDBVersion')

  if (!localDBVersion) {
    localStorage.setItem('localDBVersion', '0')
    localDBVersion = localStorage.getItem('localDBVersion')
  }

  if (docSnap.exists()) {
    const webDBVersion = docSnap.data().webDBVersion

    if (webDBVersion !== localDBVersion) {
      onSnapshot(refProductsDB, (snapshot) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const orders: any[] = []
        snapshot.forEach((doc) => {
          orders.push(doc.data())
        })

        const jsonData = JSON.stringify(orders)
        localStorage.setItem('productsList', jsonData)
        localStorage.setItem('localDBVersion', webDBVersion)
      })
    }
  } else {
    // docSnap.data() will be undefined in this case
    console.log('No such document!')
  }
}

export async function updateWebDataBaseVersion() {
  const id = 'JeRM5lrLePjgfthnuvK0'

  const docSnap = await getDoc(webDBRef)

  if (docSnap.exists()) {
    const webDBVersion = docSnap.data().webDBVersion

    const data = {
      webDBVersion: String(Number(webDBVersion) + 1),
    }

    const response = await updateDoc(doc(db, dbLoadDBCollection, id), data)

    return response
  }
}

export function updateLocalDataBaseVersion() {
  const localDBVersion = localStorage.getItem('localDBVersion')

  const updatedLocalDBVersion = String(Number(localDBVersion) + 1)

  localStorage.setItem('localDBVersion', updatedLocalDBVersion)
}
