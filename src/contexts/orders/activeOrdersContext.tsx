import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import { createContext, useCallback, useEffect, useState } from "react";

import { setArchivedOrdersAcess } from "@/services/dataAcess/archivedOrder";
import {
  deleteOrdersAcess,
  setOrdersAcess,
  updateOrdersAcess,
} from "@/services/dataAcess/orderAcess";
import { getOrdersObservers } from "@/services/observers/observers";

// Definições de interfaces
interface Order {
  orderDate: string;
  orderNumber: string;
  status: string;
  statusList: any[];
  supplier: string;
  id: string;
  description?: string;
  amount?: string;
  url: string;
  date?: string;
}

interface AddOrder {
  supplier: string;
  orderNumber: string;
  description?: string;
  amount?: string;
}

interface FilterType {
  supplier?: string;
  status?: string;
}

interface ActiveOrdersContextType {
  ordersList: Order[];
  getOrdersList: () => void;
  removeFilters: () => void;
  addOrder: (order: AddOrder) => void;
  updateOrder: (order: Order) => void;
  deleteOrder: (id: string) => void;
  archiveOrder: (order: Order) => void;
  setHandleFilteredList: ({ supplier, status }: FilterType) => void;
}

interface ActiveOrdersContextProviderProps {
  children: React.ReactNode;
}

// Constantes para valores padrão e estáticos
const DATE_TO_NOW = new Date().toLocaleDateString("pt-BR");
const INITIAL_ORDER_STATUS = "Pedido Criado";
const DEFAULT_STATUS = "Aguardando envio";
const DEFAULT_URL =
  "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/imageNotFound.png?alt=media&token=96a3d0f2-eca1-44e8-b65e-f39261fba4ea";

export const ActiveOrdersContext = createContext({} as ActiveOrdersContextType);

export function ActiveOrdersContextProvider({
  children,
}: ActiveOrdersContextProviderProps) {
  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [listToFilter, setListToFilter] = useState<Order[]>([]);

  // Função reutilizada para obter dados de pedidos
  const getOrdersList = useCallback(() => {
    getOrdersObservers(setOrdersList);
    getOrdersObservers(setListToFilter);
  }, []);

  useEffect(() => {
    getOrdersList();
  }, [getOrdersList]);

  // Função de filtragem
  const setHandleFilteredList = ({ supplier, status }: FilterType) => {
    if (!supplier && !status) {
      setOrdersList(listToFilter);
      return;
    }

    const filteredList = listToFilter.filter(
      (order) =>
        (!supplier || order.supplier === supplier) &&
        (!status || order.status === status),
    );
    setOrdersList(filteredList);
  };

  // Remover filtros
  const removeFilters = () => setOrdersList(listToFilter);

  // Função reutilizada para criar novo pedido
  const addOrder = ({
    orderNumber,
    supplier,
    description,
    amount,
  }: AddOrder) => {
    const id = String(Date.now());

    const newOrder: Order = {
      supplier,
      orderNumber,
      description,
      amount,
      orderDate: new Date().toISOString(),
      date: new Date().toLocaleDateString("pt-BR"),
      status: DEFAULT_STATUS,
      statusList: [
        { status: INITIAL_ORDER_STATUS, date: DATE_TO_NOW },
        { status: DEFAULT_STATUS, date: DATE_TO_NOW },
      ],
      id,
      url: DEFAULT_URL,
    };

    setOrdersAcess(newOrder, id);
  };

  // Atualização de pedido
  const updateOrder = (order: Order) => {
    updateOrdersAcess(order, order.id);
  };

  // Exclusão de pedido
  const deleteOrder = (id: string) => {
    deleteOrdersAcess(id);
  };

  // Função de arquivamento de pedidos
  const archiveOrder = (order: Order) => {
    if (order.status !== "Pedido entregue") {
      return { error: "Pedido não entregue!" };
    }

    try {
      const archivedOrder = {
        ...order,
        deliveryDate: formatDistanceToNow(new Date(order.orderDate), {
          locale: ptBR,
        }),
        month: new Date().toLocaleString("pt-BR", { month: "long" }),
        date: new Date().toLocaleDateString("pt-BR"),
      };

      setArchivedOrdersAcess(archivedOrder, order.id);
      deleteOrder(order.id);
    } catch (error) {
      console.error("Erro ao arquivar pedido:", error);
      return { error: "Falha ao arquivar pedido." };
    }
  };

  return (
    <ActiveOrdersContext.Provider
      value={{
        ordersList,
        getOrdersList,
        removeFilters,
        addOrder,
        updateOrder,
        deleteOrder,
        archiveOrder,
        setHandleFilteredList,
      }}
    >
      {children}
    </ActiveOrdersContext.Provider>
  );
}
