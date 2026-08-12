/* eslint-disable simple-import-sort/imports */
import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatPrice } from "@/util/format";
import { ServiceOrders } from "./components/ActiveServices";
import {
  ActiveServicesContext,
  Service,
} from "@/contexts/services/activeServicesContext";
import { ChartBarLabel } from "./components/serviceChart2";
import { PaginatedServices } from "./components/servicesPagination";
// import { ArchivedOrders } from "../orders/components/ArchivedOrders";

export function Services() {
  const [serviceState, setServiceState] = useState("activeServices");
  const { servicesList } = useContext(ActiveServicesContext);
  const [servicesToDisplay, setServicesToDisplay] = useState<Service[]>([]);

  const activeAmount = servicesList.reduce(
    (acc, item) => acc + Number(item.amount),
    0,
  );

  const archivedAmount = 0; /* servicesList.reduce(
    (acc, item) => acc + Number(item.amount),
    0,
  ); */

  useEffect(() => {
    localStorage.setItem("serviceStatus", "active");
  }, []);

  function handleOrderStateToArchived() {
    localStorage.setItem("serviceStatus", "archived");
    setServiceState("archivedServices");
  }

  function handleOrderStateToActived() {
    localStorage.setItem("serviceStatus", "active");
    setServiceState("activeServices");
  }

  return (
    <>
      <Helmet title="Serviços" />
      <ScrollArea className="h-screen">
        <Card className="pt-28">
          <CardHeader>
            <div className="flex justify-between">
              <div>
                <CardTitle>
                  {serviceState === "activeServices" ? (
                    <span>Serviços ativos</span>
                  ) : (
                    <span>Serviços arquivados</span>
                  )}
                </CardTitle>
              </div>

              <div className="flex gap-2">
                <Button
                  size={"sm"}
                  variant={"outline"}
                  className="max-w-24"
                  onClick={() => handleOrderStateToActived()}
                >
                  Ativos
                </Button>
                <Button
                  size={"sm"}
                  variant={"outline"}
                  className="max-w-24"
                  onClick={() => handleOrderStateToArchived()}
                >
                  Arquivados
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-14">O´S</TableHead>
                  <TableHead className="sm:table-cell">Setor</TableHead>
                  <TableHead className="sm:table-cell">Fabricante</TableHead>
                  <TableHead className="sm:table-cell">Técnico</TableHead>
                  {/* <TableHead className="sm:table-cell">Status</TableHead> */}
                  <TableHead className="sm:table-cell">Tipo</TableHead>
                  <TableHead className="md:table-cell">
                    {serviceState === "activeServices"
                      ? "O´S Aberta"
                      : "O´S Finalizada"}
                  </TableHead>
                  <TableHead className="sm:table-cell">Valor</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Retorno
                  </TableHead>
                </TableRow>
              </TableHeader>

              {serviceState === "activeServices" ? (
                <ServiceOrders servicesToDisplay={servicesToDisplay} />
              ) : (
                <></>
              )}
            </Table>
          </CardContent>

          <PaginatedServices setServicesToDisplay={setServicesToDisplay} />

          {serviceState === "activeServices" ? (
            <>
              <CardFooter className="flex justify-end pr-40 pt-16">
                <Button className="text-xl font-bold">
                  Total de serviços: {formatPrice(activeAmount)}
                </Button>
              </CardFooter>
              <div className="max-w-[600px]">
                <ChartBarLabel />
              </div>
            </>
          ) : (
            <CardFooter className="flex justify-end pr-40">
              <Button className="text-xl font-bold">
                Total de serviços: {formatPrice(archivedAmount)}
              </Button>
            </CardFooter>
          )}
        </Card>
      </ScrollArea>
    </>
  );
}
