/* eslint-disable simple-import-sort/imports */
import { createContext, useState, useEffect, useCallback } from "react";
import { getArchivedOrdersObservers } from "@/services/observers/observers";

interface Order {
  deliveryDate: string;
  orderNumber: string;
  status: string;
  supplier: string;
  id: string;
  description: string;
  amount: string;
  url: string;
  month: string;
  date?: string
}

interface FilterType {
  supplier?: string;
  month?: string;
}

interface ArchivedOrdersContextType {
  archivedOrdersList: Order[];
  getArchivedOrdersList: () => void;
  removeArchivedFilters: () => void;
  setArchivedFilteredList: (filters: FilterType) => void;
}

interface OrdersContextProviderProps {
  children: React.ReactNode;
}

export const ArchivedOrdersContext = createContext(
  {} as ArchivedOrdersContextType,
);

export function ArchivedOrdersContextProvider({
  children,
}: OrdersContextProviderProps) {
  const [archivedOrdersList, setArchivedOrdersList] = useState<Order[]>([]);
  const [listToFilter, setListToFilter] = useState<Order[]>([]);

  const getArchivedOrdersList = useCallback(() => {
    getArchivedOrdersObservers(setArchivedOrdersList);
    getArchivedOrdersObservers(setListToFilter);
  }, []);

  useEffect(() => {
    getArchivedOrdersList();
  }, [getArchivedOrdersList]);

  const setArchivedFilteredList = ({ supplier, month }: FilterType) => {
    const filteredList = listToFilter.filter((order) => {
      const supplierMatch = supplier ? order.supplier === supplier : true;
      const monthMatch = month ? order.month === month : true;
      return supplierMatch && monthMatch;
    });

    setArchivedOrdersList(filteredList);
  };

  const removeArchivedFilters = () => {
    setArchivedOrdersList(listToFilter);
  };

  return (
    <ArchivedOrdersContext.Provider
      value={{
        archivedOrdersList,
        getArchivedOrdersList,
        removeArchivedFilters,
        setArchivedFilteredList,
      }}
    >
      {children}
    </ArchivedOrdersContext.Provider>
  );
}
