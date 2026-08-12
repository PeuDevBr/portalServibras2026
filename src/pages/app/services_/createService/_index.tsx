/* eslint-disable simple-import-sort/imports */
import { useContext, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { toast, Toaster } from "sonner";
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
import { HomeLayout } from "@/pages/_layouts/headerLayout";
import { ActiveServicesContext } from "@/contexts/services/activeServicesContext";

const newServiceSchema = z.object({
  orderNumber: z.string().min(1, "Nº do Serviço é obrigatório"),
  department: z.string().min(1, "Setor é obrigatório"),
  manufacturer: z.string().min(1, "Fornecedor é obrigatório"),
  technical: z.string().min(1, "Técnico é obrigatório"),
  type: z.string().min(1, "Tipo é obrigatório"),
  returned: z.string().min(1, "Opção obrigatória"),
});

type NewOrderForm = z.infer<typeof newServiceSchema>;

export function CreateService() {
  const { servicesList, addService } = useContext(ActiveServicesContext);
  const form = useForm<NewOrderForm>({ mode: "onChange" });
  const navigate = useNavigate();

  const handleAddNewOrder = (data: NewOrderForm) => {
    const orderNumberExist = servicesList.some(
      (service) => service.orderNumber === data.orderNumber,
    );

    if (!orderNumberExist) {
      addService(data);
      navigate(`/services`);
    } else {
      toast.error("Número de O´S já cadastrado!", {
        action: {
          label: "Fechar",
          onClick: () => console.log("Fechar"),
        },
      });
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HomeLayout />
      <Toaster richColors position="top-right" />
      <div className="flex min-h-screen w-full flex-col pt-32">
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <form onSubmit={form.handleSubmit(handleAddNewOrder)}>
            <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
              <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
                <div className="flex items-center gap-4">
                  <h1 className="flex-1 text-xl font-semibold">
                    Adicionar Serviço
                  </h1>
                  <div className="ml-auto hidden gap-2 md:flex">
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/services">Descartar</Link>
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
                  <div className="grid gap-4 lg:col-span-2 lg:gap-8">
                    <Card className="min-w-96 bg-neutral-950">
                      <CardHeader>
                        <div className="flex justify-between">
                          <CardTitle>Detalhes do Serviço</CardTitle>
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
                                      {["Garantia", "Fora de garantia"].map(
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
                  </div>

                  <div className="grid gap-4">
                    <Card className="bg-neutral-950">
                      <CardHeader>
                        <CardTitle>Imagem</CardTitle>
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
                    <Link to="/services">Descartar</Link>
                  </Button>
                  <Button
                    size="sm"
                    type="submit"
                    disabled={!form.formState.isValid}
                  >
                    Salvar Serviço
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
