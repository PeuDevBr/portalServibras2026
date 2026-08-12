/* eslint-disable simple-import-sort/imports */
import { ActiveServicesContext, Service } from "@/contexts/services/activeServicesContext";
import { useContext, useEffect, useState } from "react";

// Interface do tipo de serviço (ajuste conforme sua estrutura real)


const ITEMS_PER_PAGE = 6;

interface PaginatedServicesProps {
  setServicesToDisplay: (services: Service[]) => void;
}

export const PaginatedServices = ({
  setServicesToDisplay,
}: PaginatedServicesProps) => {
  const { servicesList, getServiceList } = useContext(ActiveServicesContext);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getServiceList();
  }, [getServiceList]);

  useEffect(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentItems = servicesList.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    );
    setServicesToDisplay(currentItems);
  }, [currentPage, servicesList, setServicesToDisplay]);

  const totalPages = Math.ceil(servicesList.length / ITEMS_PER_PAGE);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="flex items-center justify-between">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="rounded bg-gray-600 px-4 py-2 text-white disabled:opacity-50"
        >
          Anterior
        </button>

        <span>
          Página {currentPage} de {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="rounded bg-gray-600 px-4 py-2 text-white disabled:opacity-50"
        >
          Próximo
        </button>
      </div>
    </div>
  );
};
