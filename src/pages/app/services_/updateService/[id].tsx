/* eslint-disable simple-import-sort/imports */
import { useContext, useEffect } from "react";
// import { ProductsContext } from "@/contexts/productsContext";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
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
// import { UploadImage } from "../components/uploadImage";
// import { useNavigate } from "react-router-dom";
import { HomeLayout } from "@/pages/_layouts/headerLayout";

import { ActiveServicesContext } from "@/contexts/services/activeServicesContext";

const newServiceProps= z.object({
  orderNumber: z.string(),
  department: z.string(),
  manufacturer: z.string(),
  technical: z.string(),
  status: z.string(),
  type: z.string(),
  amount: z.string(),
  returned: z.string(),
  id: z.string(),
});

type newOrderForm = z.infer<typeof newServiceProps>;

interface Service {
  orderDate: string;
  orderNumber: string;
  department: string;
  manufacturer: string;
  technical: string;
  type: string;
  returned: string;
  status: string;
  amount?: string;
  id: string;
}

interface UpdateFormTypes {
  orderNumber: string;
  department: string;
  manufacturer: string;
  technical: string;
  type: string;
  returned: string;
  status: string;
  amount?: string;
}

export function UpdateService() {

  const { servicesList, updateService, archiveService, deleteService } = useContext(ActiveServicesContext);

  const navigate = useNavigate();

  const { id } = useParams();
  const service = servicesList.find(
    (service: Service) => service?.orderNumber === id,
  );

  const form = useForm<newOrderForm>({
    mode: "onChange",
    defaultValues: {
      orderNumber: service?.orderNumber,
      department: service?.department,
      status: service?.status,
      manufacturer: service?.manufacturer,
      returned: service?.returned,
      type: service?.type,
      technical: service?.technical,
      amount: service?.amount,
      id: service?.id,
    },
  });

  async function handleUpdateService({
    orderNumber,
    department,
    manufacturer,
    technical,
    status,
    type,
    amount,
    returned,
  }: UpdateFormTypes) {
    try {
      if (service) {
        updateService({
          orderNumber,
          returned,
          manufacturer,
          type,
          department,
          technical,
          orderDate: service.orderDate,
          amount,
          status,
          id: service.id,
        });
      }

      navigate("/services");
    } catch (error) {
      console.error(`Error aqui: ${error}`);
    }
  }

  function handleArchiveOrder(service: any) {
    console.log("Arquivando o pedido: " + service.status);

    archiveService(service);
  }

  function handleDeleteOrder(id: string) {
    deleteService(id);
    navigate("/services");
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HomeLayout />
      <div className="flex min-h-screen w-full flex-col pt-32">
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <form onSubmit={form.handleSubmit(handleUpdateService)}>
            <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
              <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
                <div className="flex items-center gap-4">
                  <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                    Atualizar Serviço
                  </h1>
                  <div className="hidden items-center gap-2 md:ml-auto md:flex">
                    <Button variant="outline" size="sm" type="button" asChild>
                      <Link to={"/services"}>Voltar</Link>
                    </Button>
                    <Button
                      size="sm"
                      type="submit"
                      disabled={!form.formState.isValid}
                    >
                      Salvar serviço
                    </Button>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
                  <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                    <Card
                      x-chunk="dashboard-07-chunk-0"
                      className="min-w-96 bg-neutral-950"
                    >
                      <CardHeader>
                        <div className="flex justify-between">
                          <CardTitle>Detalhes do serviço</CardTitle>
                          <CardDescription>(Obrigatórios)</CardDescription>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <div className="grid gap-6">
                          <div className="grid gap-6 sm:grid-cols-2">
                            <div className="grid gap-3">
                              <Label htmlFor="orderNumber">
                                Ordem de serviço
                              </Label>
                              <Input
                                id="orderNumber"
                                type="text"
                                {...form.register("orderNumber", {
                                  required: true,
                                })}
                              />
                            </div>

                            <div className="grid gap-3">
                              <Label htmlFor="department">Retorno</Label>
                              <Controller
                                name="returned"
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
                                      {["Sim", "Não"].map((returned) => (
                                        <SelectItem
                                          key={returned}
                                          value={returned}
                                        >
                                          {returned}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                )}
                              />
                            </div>
                          </div>

                          <div className="grid gap-6 sm:grid-cols-2">
                            <div className="grid gap-3">
                              <Label htmlFor="manufacturer">Fabricante</Label>
                              <Controller
                                name="manufacturer"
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
                                        "Atlas",
                                        "Electrolux",
                                        "Esmaltec",
                                        "Elgin",
                                        "Fricon",
                                        "Itatiaia",
                                        "Philco",
                                        "Whirlpool",
                                      ].map((manufacturer) => (
                                        <SelectItem
                                          key={manufacturer}
                                          value={manufacturer}
                                        >
                                          {manufacturer}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                )}
                              />
                            </div>

                            <div className="grid gap-3">
                              <Label htmlFor="type">Tipo</Label>
                              <Controller
                                name="type"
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
                                      {["Fora de garantia", "Garantia"].map(
                                        (type) => (
                                          <SelectItem key={type} value={type}>
                                            {type}
                                          </SelectItem>
                                        ),
                                      )}
                                    </SelectContent>
                                  </Select>
                                )}
                              />
                            </div>
                          </div>

                          <div className="grid gap-6 sm:grid-cols-2">
                            <div className="grid gap-3">
                              <Label htmlFor="department">Setor</Label>
                              <Controller
                                name="department"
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
                                      {["Atendimento", "Oficina", "Split"].map(
                                        (department) => (
                                          <SelectItem
                                            key={department}
                                            value={department}
                                          >
                                            {department}
                                          </SelectItem>
                                        ),
                                      )}
                                    </SelectContent>
                                  </Select>
                                )}
                              />
                            </div>

                            <div className="grid gap-3">
                              <Label htmlFor="technical">Técnico</Label>
                              <Controller
                                name="technical"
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
                                        "Ailson",
                                        "Batista",
                                        "Daniel",
                                        "Denilson",
                                        "Edson",
                                        "Emannuel",
                                        "Eduardo",
                                        "Jefferson",
                                        "Matheus",
                                        "Renato",
                                      ].map((technical) => (
                                        <SelectItem
                                          key={technical}
                                          value={technical}
                                        >
                                          {technical}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                )}
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/*
                      <Card
                        x-chunk="dashboard-07-chunk-0"
                        className="min-w-96 bg-neutral-950"
                      >
                        <CardHeader>
                          <CardTitle>Observações do pedido</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <Input
                            id="observations"
                            type="textarea"
                            className="h-32 w-full"
                            defaultValue={order?.observations}
                            {...form.register("observations")}
                          />
                        </CardContent>
                      </Card>
                    */}
                  </div>
                  <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                    <Card
                      className="overflow-hidden bg-neutral-950"
                      x-chunk="dashboard-07-chunk-4"
                    >
                      <CardHeader>
                        <CardTitle>Status do serviço</CardTitle>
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
                                  <Select
                                    onValueChange={onChange}
                                    value={value}
                                  >
                                    <SelectTrigger>
                                      <SelectValue placeholder="Selecione" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Em atendimento">
                                        Em atendimento
                                      </SelectItem>
                                      <SelectItem value="Encerrado">
                                        Encerrado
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

                    <Card
                      className="overflow-hidden bg-neutral-950"
                      x-chunk="dashboard-07-chunk-4"
                    >
                      <CardHeader>
                        <CardTitle>Valor do serviço</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-2">
                          <div className="grid gap-3">
                            <Input
                              id="amount"
                              type="text"
                              {...form.register("amount", {
                                required: true,
                              })}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card
                      className="overflow-hidden bg-neutral-950"
                      x-chunk="dashboard-07-chunk-4"
                    >
                      <CardContent>
                        {service && (
                          <div className="flex justify-around gap-4 pt-6">
                            <Button
                              className="min-w-28"
                              onClick={() => handleArchiveOrder(service)}
                            >
                              Arquivar
                            </Button>
                            <Button
                              className="min-w-28"
                              variant={"destructive"}
                              type="button"
                              onClick={() => handleDeleteOrder(service.id)}
                            >
                              Excluir
                            </Button>
                          </div>
                        )}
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
