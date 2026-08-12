/* eslint-disable simple-import-sort/imports */
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import { createContext, useCallback, useEffect, useState } from "react";

import { setArchivedOrdersAcess } from "@/services/dataAcess/archivedOrder";
import { getServicesObservers } from "@/services/observers/observers";
import {
  deleteServicesAcess,
  setServicesAcess,
  updateServicesAcess,
} from "@/services/dataAcess/serviceAcess";

// Definições de interfaces
export interface Service {
  orderDate: string;
  orderNumber: string;
  department: string;
  manufacturer: string;
  technical: string;
  type: string;
  returned: string;
  status: string;
  id: string;
  amount?: string;
}

interface AddService {
  orderNumber: string;
  department: string;
  manufacturer: string;
  technical: string;
  type: string;
  returned: string;
}

interface FilterType {
  department?: string;
  status?: string;
  manufacturer?: string;
  technical?: string;
  type?: string;
}

interface ActiveServicesContextType {
  servicesList: Service[];
  getServiceList: () => void;
  removeFilters: () => void;
  addService: (service: AddService) => void;
  updateService: (service: Service) => void;
  deleteService: (id: string) => void;
  archiveService: (service: Service) => void;
  setHandleFilteredList: ({ department, status }: FilterType) => void;
}

interface ActiveServicesContextProviderProps {
  children: React.ReactNode;
}

// Constantes para valores padrão e estáticos
const DEFAULT_STATUS = "Em atendimento";
const DEFAULT_AMOUNT = "0";

export const ActiveServicesContext = createContext(
  {} as ActiveServicesContextType,
);

export function ActiveServicesContextProvider({
  children,
}: ActiveServicesContextProviderProps) {
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [listToFilter, setListToFilter] = useState<Service[]>([]);

  // Função reutilizada para obter dados do serviço
  const getServiceList = useCallback(() => {
    getServicesObservers(setServicesList);
    getServicesObservers(setListToFilter);
  }, []);

  useEffect(() => {
    getServiceList();
  }, [getServiceList]);

  // Função de filtragem
  const setHandleFilteredList = ({
    department,
    manufacturer,
    technical,
    status,
    type,
  }: FilterType) => {
    const noFiltersApplied =
      !department && !manufacturer && !technical && !status && !type;

    if (noFiltersApplied) {
      setServicesList(listToFilter);
      return;
    }

    const filteredList = listToFilter.filter(
      (service) =>
        (!department || service.department === department) &&
        (!manufacturer || service.manufacturer === manufacturer) &&
        (!technical || service.technical === technical) &&
        (!status || service.status === status) &&
        (!type || service.type === type),
    );

    setServicesList(filteredList);
  };

  // Remover filtros
  const removeFilters = () => setServicesList(listToFilter);

  // Função reutilizada para criar novo serviço
  const addService = ({
    orderNumber,
    department,
    manufacturer,
    technical,
    type,
    returned,
  }: AddService) => {
    const id = String(Date.now());

    const newOrder: Service = {
      department,
      orderNumber,
      manufacturer,
      technical,
      type,
      returned,
      amount: DEFAULT_AMOUNT,
      orderDate: new Date().toISOString(),
      status: DEFAULT_STATUS,
      id,
    };

    setServicesAcess(newOrder, id);
  };

  // Atualização do serviço
  const updateService = (service: Service) => {
    updateServicesAcess(service, service.id);
  };

  // Exclusão do serviço
  const deleteService = (id: string) => {
    deleteServicesAcess(id);
  };

  // Função de arquivamento do serviços
  const archiveService = (service: Service) => {
    if (service.status !== "Encerrado") {
      return { error: "Serviço não encerrado!" };
    }

    try {
      const archivedService = {
        ...service,
        deliveryDate: formatDistanceToNow(new Date(service.orderDate), {
          locale: ptBR,
        }),
        month: new Date().toLocaleString("pt-BR", { month: "long" }),
      };

      setArchivedOrdersAcess(archivedService, service.id);
      deleteService(service.id);
    } catch (error) {
      console.error("Erro ao arquivar pedido:", error);
      return { error: "Falha ao arquivar pedido." };
    }
  };

  return (
    <ActiveServicesContext.Provider
      value={{
        servicesList,
        getServiceList,
        setHandleFilteredList,
        removeFilters,
        addService,
        updateService,
        deleteService,
        archiveService,
      }}
    >
      {children}
    </ActiveServicesContext.Provider>
  );
}
