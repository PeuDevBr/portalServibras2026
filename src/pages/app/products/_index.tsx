/* eslint-disable simple-import-sort/imports */
import { useContext, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ProductsContext } from "@/contexts/products/productsContext";
import { loadWebDataBase } from "@/services/dataAcess/loadDBData";
// import { Check } from "lucide-react";

export function Products() {
  const { productsList, setFilteredList } = useContext(ProductsContext);
  console.log(productsList);

  useEffect(() => {
    loadWebDataBase();
  }, []);

  useEffect(() => {
    if (productsList.length === 0) {
      setFilteredList({ textInput: "compressor" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Helmet title="Produtos" />

      <ScrollArea className="h-screen">
        <div className="flex justify-center pt-32">
          <div className="grid max-w-[1440px] pt-12 md:grid-cols-2 lg:grid-cols-3">
            {productsList.map((product) => {
              return (
                <Card
                  key={product?.code}
                  className="mx-4 my-2 flex items-center border-2 md:border lg:min-w-80"
                >
                  <Button asChild>
                    <Link
                      to={`/products/product/${product?.code}`}
                      className="m-2 flex min-h-28 min-w-32 justify-center rounded-md bg-white"
                    >
                      {product?.url ? (
                        <img src={product?.url} className="h-28 w-28" alt="" />
                      ) : (
                        <img
                          src={
                            "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/imageNotFound.png?alt=media&token=96a3d0f2-eca1-44e8-b65e-f39261fba4ea"
                          }
                          className="h-28 w-28"
                          alt=""
                        />
                      )}
                    </Link>
                  </Button>
                  <CardContent className="flex w-full flex-col">
                    {/* Marca alinhada à direita */}
                    <div className="flex justify-end text-xs">
                      <span className="text-right">{product.brand}</span>
                    </div>

                    {/* Código e nome do produto */}
                    <div>
                      <span className="text-xl font-bold">{product.code}</span>

                      <div className="min-h-10">
                        <p className="text-sm text-muted-foreground">
                          {product?.name.toUpperCase()}
                        </p>
                      </div>

                      {/* Botão Add (visível apenas em dispositivos móveis) 
                      <div className="-mb-4 flex justify-end md:hidden">
                        <Button className="max-h-6 max-w-10">Add</Button>
                      </div>
                      */}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </ScrollArea>
    </>
  );
}
