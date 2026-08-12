import { Controller } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function UpdateOrderStatus({form}: any) {
  return (
    <Card
      className="overflow-hidden bg-neutral-950"
      x-chunk="dashboard-07-chunk-4"
    >
      <CardHeader>
        <CardTitle>Status do pedido</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          <div className="grid gap-3">
            <Controller
              name="status"
              control={form.control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => {
                return (
                  <Select onValueChange={onChange} value={value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Aguardando envio">
                        Aguardando envio
                      </SelectItem>
                      <SelectItem value="Sem estoque">Sem estoque</SelectItem>
                      <SelectItem value="Bloqueio financeiro">
                        Bloqueio financeiro
                      </SelectItem>
                      <SelectItem value="Pedido enviado">
                        Pedido enviado
                      </SelectItem>
                      <SelectItem value="Retenção fiscal">
                        Retenção fiscal
                      </SelectItem>
                      <SelectItem value="Retido na transportadora">
                        Retido na transportadora
                      </SelectItem>
                      <SelectItem value="Entrega parcial">
                        Entrega parcial
                      </SelectItem>
                      <SelectItem value="Pedido entregue">
                        Pedido entregue
                      </SelectItem>
                    </SelectContent>
                  </Select>
                );
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
