import { useContext, useEffect } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";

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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { ProductsContext } from "@/contexts/products/productsContext";
import { HomeLayout } from "@/pages/_layouts/headerLayout";

export function Product() {
  const { productsList } = useContext(ProductsContext);
  const navigate = useNavigate();

  const { code } = useParams();
  const product = productsList.find((product: any) => product.code === code);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HomeLayout />

      <ScrollArea className="h-screen">
        <div className="flex min-h-screen w-full flex-col pt-32">
          <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
            <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
              <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
                <div className="flex items-center gap-4">
                  <div className="hidden items-center gap-4 md:ml-auto md:flex">
                    <Button
                      variant="outline"
                      size="default"
                      type="button"
                      onClick={() => navigate(-1)}
                    >
                      Voltar
                    </Button>
                    <Button className="hidden md:flex" size="sm" asChild>
                      <NavLink to={`/products/updateProduct/${code}`}>
                        Editar produto
                      </NavLink>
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
                        <CardTitle>Detalhes do produto</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-6">
                          <div className="grid gap-3">
                            <Label htmlFor="code">Código</Label>
                            <Input
                              id="code"
                              type="text"
                              className="w-full"
                              defaultValue={product?.code}
                              readOnly
                            />
                          </div>
                          <div className="grid gap-3">
                            <Label htmlFor="name">Descrição</Label>
                            <Input
                              id="code"
                              type="text"
                              className="w-full"
                              defaultValue={product?.name}
                              readOnly
                            />
                          </div>
                          <div className="grid gap-3">
                            <Label htmlFor="model">Modelo aplicado</Label>
                            <Textarea
                              id="model"
                              className="min-h-28"
                              defaultValue={product?.model}
                              readOnly
                            />
                          </div>
                          <div className="hidden sm:block">
                            <Label htmlFor="title">Palavras-chave</Label>
                            <Textarea
                              id="title"
                              className="min-h-24"
                              defaultValue={product?.title}
                              readOnly
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                    <Card
                      className="overflow-hidden bg-neutral-950"
                      x-chunk="dashboard-07-chunk-4"
                    >
                      <CardHeader>
                        <CardTitle>Imagem do produto</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {product && (
                          <div className="grid gap-2">
                            {product.url ? (
                              <img
                                alt="Product image"
                                className="aspect-square w-full rounded-md bg-white object-cover"
                                height="300"
                                src={product.url}
                                width="300"
                              />
                            ) : (
                              <img
                                alt="Product image"
                                className="aspect-square w-full rounded-md bg-white object-cover"
                                height="300"
                                src={
                                  "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/imageNotFound.png?alt=media&token=96a3d0f2-eca1-44e8-b65e-f39261fba4ea"
                                }
                                width="300"
                              />
                            )}
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card
                      x-chunk="dashboard-07-chunk-5"
                      className="bg-neutral-950 lg:min-w-[300px]"
                    >
                      <CardHeader>
                        <CardTitle>Fornecedor</CardTitle>
                        <CardDescription>{product?.brand}</CardDescription>
                      </CardHeader>
                    </Card>

                    <Card
                      x-chunk="dashboard-07-chunk-5"
                      className="hidden bg-neutral-950 sm:block"
                    >
                      <CardHeader>
                        <CardTitle>Clonar produto</CardTitle>
                        <CardDescription className="pt-4">
                          Criar uma cópia do produto alterando somente os dados
                          selecionados.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex justify-center">
                        {product && (
                          <Button size="sm" className="px-8" asChild>
                            <Link to={`/products/cloneProduct/${product.code}`}>
                              Clonar produto
                            </Link>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 md:hidden">
                  <Button onClick={() => navigate(-1)} >Voltar</Button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </ScrollArea>
    </>
  );
}
