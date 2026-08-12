import { Controller } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function UpdateOrderDetails({ order, form }: any) {
  return (
    <Card x-chunk="dashboard-07-chunk-0" className="min-w-96 bg-neutral-950">
      <CardHeader>
        <div className="flex justify-between">
          <CardTitle>Detalhes do pedido</CardTitle>
          <CardDescription>(Obrigatórios)</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="code">Nº do pedido</Label>
            <Input
              id="orderNumber"
              type="text"
              className="h-12 w-full"
              defaultValue={order?.orderNumber}
              {...form.register("orderNumber", {
                required: true,
              })}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="name">Descrição</Label>
            <Input
              id="description"
              type="text"
              className="h-12 w-full"
              defaultValue={order?.description}
              {...form.register("description", {
                required: true,
              })}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="grid gap-3">
              <Label htmlFor="supplier">Fornecedor</Label>
              <Controller
                name="supplier"
                control={form.control}
                rules={{ required: true }}
                render={({ field: { onChange, value } }) => {
                  return (
                    <Select onValueChange={onChange} value={value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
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
                        <SelectItem value="Mercado Livre">
                          Mercado Livre
                        </SelectItem>
                        <SelectItem value="Midea">Midea</SelectItem>
                        <SelectItem value="Whirlpool">Whirlpool</SelectItem>
                        <SelectItem value="Wurth">Wurth</SelectItem>
                      </SelectContent>
                    </Select>
                  );
                }}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="amount">Valor do pedido</Label>
              <Input
                id="amount"
                type="string"
                className="w-full"
                defaultValue={order?.amount}
                {...form.register("amount", { required: true })}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
