import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { CopperTable } from "./copper-table";

export function SplitQuotation() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold tracking-tight">Cotação Split</h1>

      <div className="space-y-2.5">
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[140px]">Peça</TableHead>
                <TableHead className="w-[180px]">Quantidade</TableHead>
                <TableHead className="w-[140px]">Valor (m)</TableHead>
                <TableHead>Valor Total</TableHead>
                <TableHead className="w-[140px]">Peso Total</TableHead>
              </TableRow>
            </TableHeader>
            
            <CopperTable />
          </Table>
        </div>
      </div>
    </div>
  );
}
