/* eslint-disable simple-import-sort/imports */
import { Menu, Package2 } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { OrdersFilter } from "./filters/ordersFilters";
import { Productsbar } from "./productsBar";
import { ServicesFilter } from "./filters/servicesFilters";
import { QuotationsBar } from "./quotationsBar";

export function LinkBar() {
  const location = useLocation();

  return (
    <div className="flex w-full flex-col">
      <header className="sticky top-0 flex h-12 items-center justify-between gap-4 border-b bg-background px-4 pb-2 md:px-6">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          {location.pathname === "/" ? (
            <NavLink to="/" className="text-foreground transition-colors">
              Início
            </NavLink>
          ) : (
            <NavLink
              to="/"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Início
            </NavLink>
          )}
          {location.pathname === "/products" ? (
            <NavLink
              to="/products"
              className="text-foreground transition-colors"
            >
              Produtos
            </NavLink>
          ) : (
            <NavLink
              to="/products"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Produtos
            </NavLink>
          )}
          {location.pathname === "/orders" ? (
            <NavLink to="/orders" className="text-foreground transition-colors">
              Pedidos
            </NavLink>
          ) : (
            <NavLink
              to="/orders"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Pedidos
            </NavLink>
          )}
          {location.pathname === "/quotations" ? (
            <NavLink
              to="/quotations"
              className="text-foreground transition-colors"
            >
              Cotação
            </NavLink>
          ) : (
            <NavLink
              to="/quotations"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Cotação
            </NavLink>
          )}
          {/* location.pathname === "/requisitions" ? (
            <NavLink
              to="/requisitions"
              className="text-foreground transition-colors"
            >
              Requisições
            </NavLink>
          ) : (
            <NavLink
              to="/requisitions"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Requisições
            </NavLink>
          ) */}
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[200px]">
            <nav className="grid gap-6 text-lg font-medium">
              <NavLink
                to="#"
                className="flex items-center gap-2 text-lg font-semibold"
              >
                <Package2 className="h-6 w-6" />
                <span className="sr-only">Acme Inc</span>
              </NavLink>
              <NavLink
                to="/"
                className="text-muted-foreground hover:text-foreground"
              >
                <Button className="min-w-36" asChild>
                  <SheetClose>Início</SheetClose>
                </Button>
              </NavLink>
              <NavLink
                to="/products"
                className="text-muted-foreground hover:text-foreground"
              >
                <Button className="min-w-36" asChild>
                  <SheetClose>Produtos</SheetClose>
                </Button>
              </NavLink>
              {/* <NavLink
                to="/services"
                className="text-muted-foreground hover:text-foreground"
              >
                Serviços
              </NavLink>
              <NavLink
                to="/requisitions"
                className="text-muted-foreground hover:text-foreground"
              >
                Requisições
              </NavLink> */}
            </nav>
          </SheetContent>
        </Sheet>

        {location.pathname === "/products" && <Productsbar />}
        {location.pathname === "/orders" && <OrdersFilter />}
        {location.pathname === "/services" && <ServicesFilter />}
        {location.pathname === "/quotations" && <QuotationsBar />}
      </header>
    </div>
  );
}
