import { format, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { ActiveOrdersContext } from "@/contexts/orders/activeOrdersContext";
import { formatPrice } from "@/util/format";

import { OrderStatus } from "./order-status";

export function ActiveOrders() {
  const { ordersList, getOrdersList } = useContext(ActiveOrdersContext);

  useEffect(() => {
    getOrdersList();
  }, [getOrdersList]);

  return (
    <TableBody>
      {ordersList.map(
        ({
          id,
          supplier,
          orderNumber,
          description,
          status,
          orderDate,
          amount,
          url,
          date,
        }) => (
          <TableRow key={id}>
            <TableCell>
              <Button variant="outline" className="min-h-14 min-w-32" asChild>
                <Link
                  to={`/orders/updateOrder/${orderNumber}`}
                  className="flex flex-col gap-1"
                >
                  <div className="font-medium">{supplier}</div>
                  <div className="text-sm text-muted-foreground md:inline">
                    {orderNumber}
                  </div>
                </Link>
              </Button>
            </TableCell>

            <TableCell className="sm:table-cell">{description || ""}</TableCell>

            <TableCell className="hidden sm:table-cell">
              <div className="flex items-center gap-2">
                <OrderStatus status={status} />
                {status}
              </div>
            </TableCell>

            <TableCell title={date} className="hidden md:table-cell">
              {date || " - - - - - - - "}
            </TableCell>

            {orderDate && (
              <TableCell
                title={format(new Date(orderDate), "d 'de' LLLL 'de' yyyy", {
                  locale: ptBR,
                })}
                className="hidden md:table-cell"
              >
                {formatDistanceToNow(new Date(orderDate), {
                  addSuffix: true,
                  locale: ptBR,
                })}
              </TableCell>
            )}

            <TableCell className="hidden text-right md:table-cell">
              {amount ? formatPrice(Number(amount)) : ""}
            </TableCell>

            <TableCell className="hidden text-end md:table-cell">
              <Button variant="outline" asChild>
                <Link to={url} target="_blank" className="flex justify-end">
                  Visualizar
                </Link>
              </Button>
            </TableCell>
          </TableRow>
        ),
      )}
    </TableBody>
  );
}
