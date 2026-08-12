/* eslint-disable simple-import-sort/imports */
import { format, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import { formatPrice } from "@/util/format";

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";

interface Service {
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

interface ServiceOrdersProps {
  servicesToDisplay: Service[];
}


export function ServiceOrders({ servicesToDisplay }: ServiceOrdersProps) {
  return (
    <>
      <TableBody>
        {servicesToDisplay.map(
          ({
            orderNumber,
            department,
            manufacturer,
            technical,
            // status,
            type,
            orderDate,
            amount,
            returned,
          }) => (
            <TableRow className="max-h-4" key={orderNumber}>
              <TableCell className="pl-10">
                <Button
                  variant="outline"
                  className="max-h-7 min-w-[120px]"
                  asChild
                >
                  <Link to={`/services/updateService/${orderNumber}`}>
                    {orderNumber}
                  </Link>
                </Button>
              </TableCell>

              <TableCell className="sm:table-cell">
                {department || ""}
              </TableCell>

              <TableCell className="hidden sm:table-cell">
                {manufacturer}
              </TableCell>

              <TableCell className="hidden md:table-cell">
                {technical}
              </TableCell>
              {/* <TableCell className="hidden md:table-cell">{status}</TableCell> */}
              <TableCell className="hidden md:table-cell">{type}</TableCell>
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
              <TableCell className="hidden md:table-cell">
                {formatPrice(Number(amount))}
              </TableCell>
              <TableCell className="hidden md:table-cell">{returned}</TableCell>
            </TableRow>
          ),
        )}
      </TableBody>
    </>
  );
}
