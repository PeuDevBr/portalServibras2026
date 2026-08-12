/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable simple-import-sort/imports */
import { Button } from "@/components/ui/button";
import { ActiveServicesContext } from "@/contexts/services/activeServicesContext";
import { useContext, useEffect, useState } from "react";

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

type Service = {
  manufacturer: string;
  orderNumber: string;
  type: string;
  technical: string;
  department?: string;
  returned: string;
};

export function ServiceTable() {
  const { addService, servicesList } = useContext(ActiveServicesContext);

  const [serviceArray, setServiceArray] = useState<Service[]>([]);

  useEffect(() => {
    function ModifyArray() {
      const updatedServices = services.map((service) => ({
        manufacturer: service.Fabricante,
        orderNumber: service.OS,
        type: service.Garantia,
        technical: service.Assessor,
        attendant: service.Atendente,
        status: service.Situacao,
      }));

      const updatedServices2 = updatedServices.map((service) => ({
        ...service,
        manufacturer:
          service.manufacturer === "BRASTEMP & CONSUL"
            ? "Whirlpool"
            : service.manufacturer,
        type: service.type === "Não" ? "Fora de garantia" : service.type,
      }));

      const updatedServices3 = updatedServices2.map((service) => ({
        ...service,
        manufacturer:
          service.manufacturer === "ELECTROLUX 2"
            ? "Electrolux"
            : service.manufacturer,
      }));

      const atendimento = ["AILSON", "BATISTA", "RENATO", "EDUARDO"];
      const oficina = ["EDSON", "EDENILSON", "MATHEUS", "JEFFERSON"];
      const split = ["EMANNUEL", "DANIEL", "VALMIR"];

      const updatedServices4 = updatedServices3.map((service) => {
        let department;

        if (atendimento.includes(service.technical)) {
          department = "Atendimento";
        } else if (oficina.includes(service.technical)) {
          department = "Oficina";
        } else if (split.includes(service.technical)) {
          department = "Split";
        }

        return {
          ...service,
          ...(department && { department }),
        };
      });

      const updatedServices5 = updatedServices4.map(
        ({ attendant, status, ...rest }) => ({
          ...rest,
          returned: "Não",
        }),
      );

      const finalArray = updatedServices5.map((service) => ({
        ...service,
        technical:
          service.technical.charAt(0).toUpperCase() +
          service.technical.slice(1).toLowerCase(),
        manufacturer:
          service.manufacturer.charAt(0).toUpperCase() +
          service.manufacturer.slice(1).toLowerCase(),
      }));

      setServiceArray(finalArray);
    }
    ModifyArray();
  }, []);

  function waitOneSecond() {
    return new Promise((resolve) => setTimeout(resolve, 10));
  }

  async function showElementsWithDelay(array: any) {
    for (const item of array) {
      await waitOneSecond();

      const orderNumberExist = servicesList.some(
        (service) => service.orderNumber === item.orderNumber,
      );

      if (!orderNumberExist) {
        console.log("Número de O´S único");
        addService(item);
      }
      
    }
  }

  return (
    <>
      <div className="w-full flex-col pl-10 pt-32">
        <h1 className="flex-1 text-xl font-semibold">Adicionar Serviço</h1>
        <div className="ml-auto hidden gap-2 pt-8 md:flex">
          <Button
            size="sm"
            type="button"
            onClick={() => showElementsWithDelay(serviceArray)}
          >
            Salvar serviço
          </Button>
        </div>
      </div>
    </>
  );
}
