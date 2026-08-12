import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { ArchivedOrdersContext } from "@/contexts/orders/archivedOrdersContext";
import { formatPrice } from "@/util/format";

import { OrderStatus } from "./order-status";

export function ArchivedOrders() {
  const { getArchivedOrdersList, archivedOrdersList } = useContext(
    ArchivedOrdersContext,
  );

  useEffect(() => {
    getArchivedOrdersList();
  }, [getArchivedOrdersList]);

  return (
    <TableBody>
      {archivedOrdersList.map(
        ({
          id,
          supplier,
          orderNumber,
          description,
          status,
          deliveryDate,
          amount,
          url,
          date,
        }) => (
          <TableRow key={id}>
            <TableCell>
              <Button
                variant="outline"
                className="min-h-14 min-w-32 cursor-not-allowed"
                asChild
                aria-disabled="true"
              >
                <Link to="#" className="flex flex-col gap-1">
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

            <TableCell title={deliveryDate} className="hidden md:table-cell">
              {deliveryDate}
            </TableCell>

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
