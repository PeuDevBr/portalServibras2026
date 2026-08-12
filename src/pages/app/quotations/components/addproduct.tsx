/* eslint-disable simple-import-sort/imports */
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SearchBar } from "./searchBar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useContext } from "react";
import { ProductsContext } from "@/contexts/products/productsContext";
import { Separator } from "@/components/ui/separator";

export function Addproduct() {
  const { productsList } = useContext(ProductsContext);

  return (
    <Sheet>
      <div className="mr-6 flex justify-end">
        <SheetTrigger asChild>
          <Button variant="outline" className="gap-2">
            <span className="md:hidden lg:flex">Adicionar</span>
            <span>+</span>
          </Button>
        </SheetTrigger>
      </div>
      <SheetContent>
        <SheetHeader>
          <SearchBar />
        </SheetHeader>

        <ScrollArea className="my-8 h-[400px] w-[350px] rounded-md border">
          {productsList.length === 0 ? (
            <span></span>
          ) : (
            <div className="flex flex-col">
              {productsList.map((product) => {
                return (
                  <div key={product.code}>
                    <div className="flex justify-between pb-1 pt-1">
                      {product.code.length > 12 ? (
                        <span title={product.code} className="text-sm">
                          {product.code.slice(0, 12) + "..."}
                        </span>
                      ) : (
                        <span className="text-sm">
                          {product.code.slice(0, 12)}
                        </span>
                      )}
                      <span
                        title={product.name}
                        className="w-[200px] truncate text-sm"
                      >
                        {product.name.toUpperCase()}
                      </span>
                    </div>

                    <Separator />
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>

        <SheetFooter className="pt-4">
          <Button type="submit">Add</Button>
          <SheetClose asChild>
            <Button variant="outline">Voltar</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
