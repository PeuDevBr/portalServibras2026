import { useState } from "react";

const services = [
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206175",
    Garantia: "Não",
    Assessor: "EDUARDO",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206176",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206177",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "ELECTROLUX 2",
    OS: "206178",
    Garantia: "Não",
    Assessor: "JEFFERSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206179",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206180",
    Garantia: "Não",
    Assessor: "BATISTA",
    Atendente: "DAYANE M.",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206181",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206182",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206183",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206184",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206185",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206186",
    Garantia: "Não",
    Assessor: "BATISTA",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "ELECTROLUX 2",
    OS: "206187",
    Garantia: "Não",
    Assessor: "EDSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "ELECTROLUX 2",
    OS: "206188",
    Garantia: "Não",
    Assessor: "EDENILSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206189",
    Garantia: "Não",
    Assessor: "EDENILSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206190",
    Garantia: "Não",
    Assessor: "BATISTA",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "ELECTROLUX 2",
    OS: "206191",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206192",
    Garantia: "Não",
    Assessor: "JEFFERSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "ELECTROLUX 2",
    OS: "206193",
    Garantia: "Não",
    Assessor: "JEFFERSON",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206194",
    Garantia: "Estendida",
    Assessor: "EDUARDO",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "ELECTROLUX 2",
    OS: "206195",
    Garantia: "Não",
    Assessor: "EDSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "GELOPAR",
    OS: "206196",
    Garantia: "Não",
    Assessor: "EDUARDO",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "ELECTROLUX 2",
    OS: "206197",
    Garantia: "Não",
    Assessor: "AILSON",
    Atendente: "KARLLEANY",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206198",
    Garantia: "Estendida",
    Assessor: "EDUARDO",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
  {
    Fabricante: "BRASTEMP & CONSUL",
    OS: "206199",
    Garantia: "Estendida",
    Assessor: "EDUARDO",
    Atendente: "MAYARA",
    Situacao: "Em Atendimento",
  },
];

const ITEMS_PER_PAGE = 15;

const PaginatedServices = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = services.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="mx-auto max-w-3xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Lista de Serviços</h1>

      <table className="mb-4 w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-2 py-1">OS</th>
            <th className="border px-2 py-1">Fabricante</th>
            <th className="border px-2 py-1">Assessor</th>
            <th className="border px-2 py-1">Atendente</th>
            <th className="border px-2 py-1">Garantia</th>
            <th className="border px-2 py-1">Situação</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((item) => (
            <tr key={item.OS}>
              <td className="border px-2 py-1">{item.OS}</td>
              <td className="border px-2 py-1">{item.Fabricante}</td>
              <td className="border px-2 py-1">{item.Assessor}</td>
              <td className="border px-2 py-1">{item.Atendente}</td>
              <td className="border px-2 py-1">{item.Garantia}</td>
              <td className="border px-2 py-1">{item.Situacao}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="rounded bg-blue-500 px-4 py-2 text-white disabled:opacity-50"
        >
          Anterior
        </button>

        <span>
          Página {currentPage} de {totalPages}
        </span>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="rounded bg-blue-500 px-4 py-2 text-white disabled:opacity-50"
        >
          Próximo
        </button>
      </div>
    </div>
  );
};

export default PaginatedServices;
