import { useContext, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Button } from "@/components/ui/button";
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
import { ActiveOrdersContext } from "@/contexts/orders/activeOrdersContext";
import { HomeLayout } from "@/pages/_layouts/headerLayout";

const newOrderSchema = z.object({
  orderNumber: z.string().min(1, "Nº do pedido é obrigatório"),
  status: z.string(),
  supplier: z.string().min(1, "Fornecedor é obrigatório"),
  description: z.string().min(1, "Descrição é obrigatória"),
  amount: z.string().optional(),
  url: z.string().optional(),
});

type NewOrderForm = z.infer<typeof newOrderSchema>;

export function CreateOrder() {
  const { addOrder } = useContext(ActiveOrdersContext);
  const form = useForm<NewOrderForm>({ mode: "onChange" });
  const navigate = useNavigate();

  const handleAddNewOrder = (data: NewOrderForm) => {
    addOrder(data);
    navigate(`/orders`);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HomeLayout />
      <div className="flex min-h-screen w-full flex-col pt-32">
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <form onSubmit={form.handleSubmit(handleAddNewOrder)}>
            <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
              <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
                <div className="flex items-center gap-4">
                  <h1 className="flex-1 text-xl font-semibold">
                    Adicionar pedido
                  </h1>
                  <div className="ml-auto hidden gap-2 md:flex">
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/orders">Descartar</Link>
                    </Button>
                    <Button
                      size="sm"
                      type="submit"
                      disabled={!form.formState.isValid}
                    >
                      Salvar pedido
                    </Button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
                  <div className="grid gap-4 lg:col-span-2 lg:gap-8">
                    <Card className="min-w-96 bg-neutral-950">
                      <CardHeader>
                        <div className="flex justify-between">
                          <CardTitle>Detalhes do pedido</CardTitle>
                          <CardDescription>(Obrigatórios)</CardDescription>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6">
                          <div className="grid gap-3">
                            <Label htmlFor="orderNumber">Nº do pedido</Label>
                            <Input
                              id="orderNumber"
                              type="text"
                              {...form.register("orderNumber", {
                                required: true,
                              })}
                            />
                          </div>

                          <div className="grid gap-3">
                            <Label htmlFor="description">Descrição</Label>
                            <Input
                              id="description"
                              type="text"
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
                                render={({ field: { onChange, value } }) => (
                                  <Select
                                    onValueChange={onChange}
                                    value={value}
                                  >
                                    <SelectTrigger>
                                      <SelectValue placeholder="Selecione" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {[
                                        "Alado",
                                        "Atlas",
                                        "Dufrio",
                                        "Electrolux",
                                        "Esmaltec",
                                        "Ferragens Negrão",
                                        "Fricon",
                                        "Frigelar",
                                        "Frionel",
                                        "Friopeças",
                                        "FrioRio",
                                        "Itatiaia",
                                        "Mercado Livre",
                                        "Midea",
                                        "Philco",
                                        "Refrcril",
                                        "Whirlpool",
                                        "Wurth",
                                      ].map((supplier) => (
                                        <SelectItem
                                          key={supplier}
                                          value={supplier}
                                        >
                                          {supplier}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                )}
                              />
                            </div>

                            <div className="grid gap-3">
                              <Label htmlFor="amount">Valor do pedido</Label>
                              <Input
                                id="amount"
                                type="text"
                                {...form.register("amount")}
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid gap-4">
                    <Card className="bg-neutral-950">
                      <CardHeader>
                        <CardTitle>Imagem do pedido</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-2">
                          <img
                            alt="Product image"
                            className="aspect-square w-full rounded-md bg-white object-cover"
                            height="300"
                            src="https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/image-removebg-preview%20(3).png?alt=media&token=e026693f-7385-4ed6-a461-2f56f171767e"
                            width="300"
                          />
                          <div className="mt-2 grid grid-cols-3 gap-2">
                            {/* <UploadImage id="uploadInput" setUrl={""} urlId={""} /> */}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 md:hidden">
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/orders">Descartar</Link>
                  </Button>
                  <Button
                    size="sm"
                    type="submit"
                    disabled={!form.formState.isValid}
                  >
                    Salvar Produto
                  </Button>
                </div>
              </div>
            </main>
          </form>
        </div>
      </div>
    </>
  );
}
