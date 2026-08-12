import { collection, onSnapshot, query } from "firebase/firestore";

import { db } from "@/firebase.Config";

const dbOrdersCollection = "partsOrders";
const dbArchivedCollection = "archivedOrders";
const dbServicesCollection = "services";
const dbQuotationsCollection = "quotations"

export function getOrdersObservers(
  // callback = setRequisition()
  callback: React.Dispatch<React.SetStateAction<any[]>>,
) {
  const q = query(collection(db, dbOrdersCollection));

  onSnapshot(q, (snapshot) => {
    const orders: any[] = [];
    snapshot.forEach((doc) => {
      orders.push(doc.data());
    });

    callback(orders);
  });
}

export function getArchivedOrdersObservers(
  // callback = setRequisition()
  callback: React.Dispatch<React.SetStateAction<any[]>>,
) {
  const q = query(collection(db, dbArchivedCollection));

  onSnapshot(q, (snapshot) => {
    const orders: any[] = [];
    snapshot.forEach((doc) => {
      orders.push(doc.data());
    });

    callback(orders);
  });
}

export function getServicesObservers(
  // callback = setRequisition()
  callback: React.Dispatch<React.SetStateAction<any[]>>,
) {
  const q = query(collection(db, dbServicesCollection));

  onSnapshot(q, (snapshot) => {
    const services: any[] = [];
    snapshot.forEach((doc) => {
      services.push(doc.data());
    });

    callback(services);
  });
}

export function getQuotationsObservers(
  // callback = setRequisition()
  callback: React.Dispatch<React.SetStateAction<any[]>>,
) {
  const q = query(collection(db, dbQuotationsCollection));

  onSnapshot(q, (snapshot) => {
    const quotations: any[] = [];
    snapshot.forEach((doc) => {
      quotations.push(doc.data());
    });

    callback(quotations);
  });
}
