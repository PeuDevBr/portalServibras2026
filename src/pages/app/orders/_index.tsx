import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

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
import { ActiveOrdersContext } from "@/contexts/orders/activeOrdersContext";
import { ArchivedOrdersContext } from "@/contexts/orders/archivedOrdersContext";
import { formatPrice } from "@/util/format";

import { ActiveOrders } from "./components/ActiveOrders";
import { ArchivedOrders } from "./components/ArchivedOrders";

export function Orders() {
  const [orderState, setOrderState] = useState("activeOrders");

  const { archivedOrdersList } = useContext(ArchivedOrdersContext);
  const { ordersList } = useContext(ActiveOrdersContext);

  const activeAmount = ordersList.reduce(
    (acc, item) => acc + Number(item.amount),
    0,
  );

  const archivedAmount = archivedOrdersList.reduce(
    (acc, item) => acc + Number(item.amount),
    0,
  );

  useEffect(() => {
    localStorage.setItem("statusOrder", "active");
  }, []);

  function handleOrderStateToArchived() {
    localStorage.setItem("statusOrder", "archived");
    setOrderState("archivedOrders");
  }

  function handleOrderStateToActived() {
    localStorage.setItem("statusOrder", "active");
    setOrderState("activeOrders");
  }

  return (
    <>
      <Helmet title="Pedidos" />

      <ScrollArea className="h-screen">
        <Card className="pt-40">
          <CardHeader>
            <div className="flex justify-between">
              <div>
                <CardTitle>
                  <Link to={"/orders/createOrder"}>
                    {orderState === "activeOrders" ? (
                      <span>Pedidos ativos</span>
                    ) : (
                      <span>Pedidos arquivados</span>
                    )}
                  </Link>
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
                  <TableHead className="pl-14">Pedido</TableHead>
                  <TableHead className="sm:table-cell">Descrição</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="hidden md:table-cell">
                    {orderState === "activeOrders"
                      ? "Data do pedido"
                      : "Data da entrega"}
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    {orderState === "activeOrders"
                      ? "Pedido em Aberto"
                      : "Tempo de entrega"}
                  </TableHead>
                  <TableHead className="hidden text-right md:table-cell">
                    Valor
                  </TableHead>
                  <TableHead className="hidden pr-10 text-right md:table-cell">
                    Arquivo
                  </TableHead>
                </TableRow>
              </TableHeader>

              {orderState === "activeOrders" ? (
                <ActiveOrders />
              ) : (
                <ArchivedOrders />
              )}
            </Table>
          </CardContent>

          <CardFooter className="flex justify-end pr-40">
            {orderState === "activeOrders" ? (
              <Button className="text-xl font-bold">
                Total de pedidos: {formatPrice(activeAmount)}
              </Button>
            ) : (
              <Button className="text-xl font-bold">
                Total de pedidos: {formatPrice(archivedAmount)}
              </Button>
            )}
          </CardFooter>
        </Card>
      </ScrollArea>
    </>
  );
}
