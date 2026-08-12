import { Search } from "lucide-react";
import { useContext } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductsContext } from "@/contexts/products/productsContext";

interface NewListFormData {
  textInput: string;
}

export function SearchBar() {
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
      <div className="flex items-center gap-4 pt-8 md:gap-2 lg:gap-4">
        <form
          className="ml-auto flex-1 sm:flex-initial"
          onSubmit={handleSubmit(handleSearchList)}
        >
          <div className="relative">
            <Input
              type="search"
              placeholder="Procurar produtos..."
              className="pl-4 sm:w-[200px] md:w-[200px] lg:w-[320px] [&::-webkit-search-cancel-button]:hidden"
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
    </>
  );
}
