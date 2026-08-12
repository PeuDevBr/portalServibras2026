import { Search } from "lucide-react";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductsContext } from "@/contexts/products/productsContext";

interface NewListFormData {
  textInput: string;
}

export function Productsbar() {
  const { setFilteredList } = useContext(ProductsContext);

  const { register, handleSubmit } = useForm<NewListFormData>({
    defaultValues: { textInput: "" },
  });

  function handleSearchList(data: NewListFormData) {
    setFilteredList(data);
    localStorage.setItem("textInput", data.textInput);
  }

  return (
    <>
      <div className="flex items-center gap-4 md:gap-2 lg:gap-4">
        <form
          className="ml-auto flex-1 sm:flex-initial"
          onSubmit={handleSubmit(handleSearchList)}
        >
          <div className="relative">
            <Input
              type="search"
              placeholder="Procurar produtos..."
              className="pl-4 sm:w-[300px] md:w-[300px] lg:w-[420px] [&::-webkit-search-cancel-button]:hidden"
              {...register("textInput")}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2.5 top-2.5 h-4 w-4 text-muted-foreground"
            >
              <Search className="absolute h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </form>
      </div>

      <Button variant={"outline"} className="mr-4 md:m-0 lg:m-0">
        <Link to={"/products/createProduct"}>
          <div className="hidden gap-2 md:flex lg:flex">
            <span className="md:hidden lg:flex">Adicionar</span>
            <span>+</span>
          </div>
        </Link>
      </Button>
    </>
  );
}
