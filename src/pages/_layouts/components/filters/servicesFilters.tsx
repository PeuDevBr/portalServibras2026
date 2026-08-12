/* eslint-disable simple-import-sort/imports */
import { zodResolver } from "@hookform/resolvers/zod";
import { Search, X } from "lucide-react";
import { useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArchivedOrdersContext } from "@/contexts/orders/archivedOrdersContext";
import { cn } from "@/lib/utils";
import { ActiveServicesContext } from "@/contexts/services/activeServicesContext";

const filterSchema = z.object({
  department: z.string().optional(),
  technical: z.string().optional(),
  manufacturer: z.string().optional(),
  status: z.string().optional(),
  type: z.string().optional(),
  month: z.string().optional(),
});

type FilterSchema = z.infer<typeof filterSchema>;

export function ServicesFilter() {
  const serviceStatus = localStorage.getItem("serviceStatus");

  // Configuração do formulário com Zod e React Hook Form
  const { control, handleSubmit, reset } = useForm<FilterSchema>({
    resolver: zodResolver(filterSchema),
  });

  // Contextos para pedidos ativos e arquivados
  const { setHandleFilteredList, removeFilters } = useContext(
    ActiveServicesContext
  );
  const { setArchivedFilteredList, removeArchivedFilters } = useContext(
    ArchivedOrdersContext,
  );

  // Função de filtro de pedidos
  function handleFilterList(data: FilterSchema) {
    const status = localStorage.getItem("statusService");
    console.log(serviceStatus);

    if (status === "archived") {
      setArchivedFilteredList(data);
    } else {
      console.log("aqui");
      setHandleFilteredList(data);
    }
  }

  // Função para resetar os filtros
  function handleResetFilter() {
    reset({
      department: "",
      technical: "",
      manufacturer: "",
      status: "",
      type: "",
      month: "",
    });

    removeArchivedFilters();
    removeFilters();
  }

  // Função auxiliar para renderizar o seletor de valores
  function renderSelectField(
    name: keyof FilterSchema,
    options: { value: string; label: string }[],
    placeholder: string,
  ) {
    return (
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value } }) => (
          <Select onValueChange={onChange} value={value}>
            <SelectTrigger
              className={cn(
                "w-[144px] pl-3 text-left font-normal",
                !value && "text-muted-foreground",
              )}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
      />
    );
  }

  return (
    <div className="flex justify-between">
      <form
        onSubmit={handleSubmit(handleFilterList)}
        className="flex items-center gap-2"
      >
        {/* Seletor de fornecedor */}
        {renderSelectField(
          "department",
          [
            { value: "Atendimento", label: "Atendimento" },
            { value: "Oficina", label: "Oficina" },
            { value: "Split", label: "Split" },
          ],
          "Setor",
        )}

        {renderSelectField(
          "manufacturer",
          [
            { value: "Atlas", label: "Atlas" },
            { value: "Electrolux", label: "Electrolux" },
            { value: "Esmaltec", label: "Esmaltec" },
            { value: "Elgin", label: "Elgin" },
            { value: "Fricon", label: "Fricon" },
            { value: "Itatiaia", label: "Itatiaia" },
            { value: "Philco", label: "Philco" },
            { value: "Whirlpool", label: "Whirlpool" },
          ],
          "Fabricante",
        )}

        {renderSelectField(
          "technical",
          [
            { value: "Ailson", label: "Ailson" },
            { value: "Batista", label: "Batista" },
            { value: "Daniel", label: "Daniel" },
            { value: "Denilson", label: "Denilson" },
            { value: "Edson", label: "Edson" },
            { value: "Emannuel", label: "Emannuel" },
            { value: "Eduardo", label: "Eduardo" },
            { value: "Jefferson", label: "Jefferson" },
            { value: "Matheus", label: "Matheus" },
            { value: "Renato", label: "Renato" },
          ],
          "Técnico",
        )}
        {/* renderSelectField(
          "status",
          [
            { value: "Encerrada", label: "Encerrada" },
            { value: "Em atendimento", label: "Em atendimento" },
          ],
          "Status",
        ) */}

        {/* Seletor de status ou mês */}
        {serviceStatus !== "archived"
          ? renderSelectField(
              "type",
              [
                { value: "Garantia", label: "Garantia" },
                { value: "Fora de garantia", label: "Fora de garantia" },
              ],
              "Tipo",
            )
          : renderSelectField(
              "month",
              [
                { value: "janeiro", label: "Janeiro" },
                { value: "fevereiro", label: "Fevereiro" },
                { value: "março", label: "Março" },
                { value: "abril", label: "Abril" },
                { value: "maio", label: "Maio" },
                { value: "junho", label: "Junho" },
                { value: "julho", label: "Julho" },
                { value: "agosto", label: "Agosto" },
                { value: "setembro", label: "Setembro" },
                { value: "outubro", label: "Outubro" },
                { value: "novembro", label: "Novembro" },
                { value: "dezembro", label: "Dezembro" },
              ],
              "Mês",
            )}

        <Button type="submit" variant="secondary" size="xs">
          <Search className="mr-2 h-4 w-4" /> Filtrar
        </Button>
        <Button
          onClick={handleResetFilter}
          type="button"
          variant="outline"
          size="xs"
        >
          <X className="mr-2 h-4 w-4" /> Remover
        </Button>
      </form>

      <Button className="ml-14" variant="outline" asChild>
        <Link to="/services/createService">
          <span className="hidden gap-2 md:flex lg:flex">
            <span className="md:hidden lg:flex">Adicionar</span>
            <span>+</span>
          </span>
        </Link>
      </Button>
    </div>
  );
}

/*
export function OrdersFilter() {
  const orderStatus = localStorage.getItem("statusOrder");

  const { control, handleSubmit, reset } = useForm<FilterSchema>({
    resolver: zodResolver(filterSchema),
  });

  const { setHandleFilteredList, removeFilters } =
    useContext(ActiveOrdersContext);

  const { setArchivedFilteredList, removeArchivedFilters } = useContext(
    ArchivedOrdersContext,
  );

  function handleFilterList(data: FilterSchema) {
    if (orderStatus === "archived") {
      setArchivedFilteredList(data);
    } else {
      setHandleFilteredList(data);
    }
  }

  function handleResetFilter() {
    reset({ department: "", status: "", month: "" });

    removeArchivedFilters();
    removeFilters();
  }

  return (
    <div className="flex justify-between">
      <form
        onSubmit={handleSubmit(handleFilterList)}
        className="flex items-center gap-2"
      >
        <Controller
          name="department"
          control={control}
          render={({ field: { onChange, value } }) => {
            return (
              <Select onValueChange={onChange} value={value}>
                <SelectTrigger
                  className={cn(
                    "w-[220px] pl-3 text-left font-normal",
                    !value && "text-muted-foreground",
                  )}
                >
                  <SelectValue placeholder="Fornecedor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="Alado">Alado</SelectItem>
                    <SelectItem value="Atlas">Atlas</SelectItem>
                    <SelectItem value="Dufrio">Dufrio</SelectItem>
                    <SelectItem value="Electrolux">Electrolux</SelectItem>
                    <SelectItem value="Embraco">Embraco</SelectItem>
                    <SelectItem value="Esmaltec">Esmaltec</SelectItem>
                    <SelectItem value="Ferragens Negrão">
                      Ferragens Negrão
                    </SelectItem>
                    <SelectItem value="Fricon">Fricon</SelectItem>
                    <SelectItem value="Frigelar">Frigelar</SelectItem>
                    <SelectItem value="Frionel">Frionel</SelectItem>
                    <SelectItem value="Friopeças">Friopeças</SelectItem>
                    <SelectItem value="FrioRio">FrioRio</SelectItem>
                    <SelectItem value="Itatiaia">Itatiaia</SelectItem>
                    <SelectItem value="Joteck">Joteck</SelectItem>
                    <SelectItem value="Midea">Midea</SelectItem>
                    <SelectItem value="Whirlpool">Whirlpool</SelectItem>
                    <SelectItem value="Wurth">Wurth</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            );
          }}
        />

        {orderStatus === "active" ? (
          <Controller
            name="status"
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <Select onValueChange={onChange} value={value}>
                  <SelectTrigger
                    className={cn(
                      "w-[220px] pl-3 text-left font-normal",
                      !value && "text-muted-foreground",
                    )}
                  >
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Aguardando envio">
                        Aguardando envio
                      </SelectItem>
                      <SelectItem value="Pedido enviado">
                        Pedido enviado
                      </SelectItem>
                      <SelectItem value="Bloqueio financeiro">
                        Bloqueio financeiro
                      </SelectItem>
                      <SelectItem value="Retido na transportadora">
                        Retido na transportadora
                      </SelectItem>
                      <SelectItem value="Retenção fiscal">
                        Retenção fiscal
                      </SelectItem>
                      <SelectItem value="Entrega parcial">
                        Entrega parcial
                      </SelectItem>
                      <SelectItem value="Pedido entregue">
                        Pedido entregue
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              );
            }}
          />
        ) : (
          <Controller
            name="month"
            control={control}
            render={({ field: { onChange, value } }) => {
              return (
                <Select onValueChange={onChange} value={value}>
                  <SelectTrigger
                    className={cn(
                      "w-[220px] pl-3 text-left font-normal",
                      !value && "text-muted-foreground",
                    )}
                  >
                    <SelectValue placeholder="Mês" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="janeiro">Janeiro</SelectItem>
                      <SelectItem value="fevereiro">Fevereiro</SelectItem>
                      <SelectItem value="março">Março</SelectItem>
                      <SelectItem value="abril">Abril</SelectItem>
                      <SelectItem value="maio">Maio</SelectItem>
                      <SelectItem value="junho">Junho</SelectItem>
                      <SelectItem value="julho">Julho</SelectItem>
                      <SelectItem value="agosto">Agosto</SelectItem>
                      <SelectItem value="setembro">Setembro</SelectItem>
                      <SelectItem value="outubro">Outubro</SelectItem>
                      <SelectItem value="novembro">Novembro</SelectItem>
                      <SelectItem value="dezembro">Dezembro</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              );
            }}
          />
        )}

        <Button type="submit" variant="secondary" size="xs">
          <Search className="mr-2 h-4 w-4" /> Filtra resultados
        </Button>
        <Button
          onClick={() => handleResetFilter()}
          type="button"
          variant="outline"
          size="xs"
        >
          <X className="mr-2 h-4 w-4" /> Remover filtros
        </Button>
      </form>
      <Button className="ml-24" variant="outline" asChild>
        <Link to="/orders/createOrder">
          <span className="hidden gap-2 md:flex lg:flex">
            <span className="md:hidden lg:flex">Adicionar</span>
            <span>+</span>
          </span>
        </Link>
      </Button>
    </div>
  );
} */
