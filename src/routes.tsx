/* eslint-disable simple-import-sort/imports */
import { createBrowserRouter } from "react-router-dom";
import { ActiveOrdersContextProvider } from "./contexts/orders/activeOrdersContext";
import { ArchivedOrdersContextProvider } from "./contexts/orders/archivedOrdersContext";
import { ProductsContextProvider } from "./contexts/products/productsContext";
import { HomeLayout } from "./pages/_layouts/headerLayout";
import { Orders } from "./pages/app/orders/_index";
import { CreateOrder } from "./pages/app/orders/createOrder/_index";
import { UpdateOrder } from "./pages/app/orders/updateOrder/[id]";
import { PageNotFound } from "./pages/app/pageNotFound";
import { Products } from "./pages/app/products/_index";
import { Cart } from "./pages/app/products/cart/_index";
import { CloneProduct } from "./pages/app/products/cloneProduct/[code]";
import { CreateProduct } from "./pages/app/products/createProduct/_index";
import { Product } from "./pages/app/products/product/[code]";
import { UpdateProduct } from "./pages/app/products/updateProduct/[code]";
import { Requisitions } from "./pages/app/requisitions/_index";
import { Services } from "./pages/app/services_/_index";
import { CreateService } from "./pages/app/services_/createService/_index";
import { ActiveServicesContextProvider } from "./contexts/services/activeServicesContext";
import { UpdateService } from "./pages/app/services_/updateService/[id]";
import { ServiceTable } from "./util/serviceTable";
import PaginatedServices from "./util/pagination";
import { Quotations } from "./pages/app/quotations";
import { Dashboard } from "./pages/app/dashboard/_index";
import { DashboardBalcao } from "./pages/app/dashboard/balcao/_index";
import { Home } from "./pages/app/home/home";
import { ServiceDashboard } from "./pages/app/services_/dashboard/serviceDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <PageNotFound />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/products",
        element: (
          <ProductsContextProvider>
            <HomeLayout />
          </ProductsContextProvider>
        ),
        children: [
          { path: "/products", element: <Products /> },
          { path: "product/:code", element: <Product /> },
          { path: "createProduct", element: <CreateProduct /> },
          { path: "updateProduct/:code", element: <UpdateProduct /> },
          { path: "cloneProduct/:code", element: <CloneProduct /> },
          { path: "cart", element: <Cart /> },
        ],
      },
      {
        path: "/orders",
        element: (
          <ActiveOrdersContextProvider>
            <ArchivedOrdersContextProvider>
              <HomeLayout />
            </ArchivedOrdersContextProvider>
          </ActiveOrdersContextProvider>
        ),
        children: [
          { path: "/orders", element: <Orders /> },
          { path: "createOrder", element: <CreateOrder /> },
          { path: "updateOrder/:id", element: <UpdateOrder /> },
        ],
      },
      {
        path: "/quotations",
        element: (
          <ActiveServicesContextProvider>
            <ProductsContextProvider>
              <HomeLayout />
            </ProductsContextProvider>
          </ActiveServicesContextProvider>
        ),
        children: [
          { path: "/quotations", element: <Quotations /> },
          { path: "createService", element: <CreateService /> },
          { path: "updateService/:id", element: <UpdateService /> },
          { path: "modify", element: <ServiceTable /> },
          { path: "pagination", element: <PaginatedServices /> },
        ],
      },
      {
        path: "/services",
        element: (
          <ActiveServicesContextProvider>
            <HomeLayout />
          </ActiveServicesContextProvider>
        ),
        children: [
          { path: "/services", element: <Services /> },
          { path: "createService", element: <CreateService /> },
          { path: "updateService/:id", element: <UpdateService /> },
          { path: "modify", element: <ServiceTable /> },
          { path: "pagination", element: <PaginatedServices /> },
          { path: "dashboard", element: <ServiceDashboard /> },
        ],
      },
      { path: "/requisitions", element: <Requisitions /> },
      { path: "/dash", element: <Dashboard /> },
      { path: "/dashboard/balcao", element: <DashboardBalcao /> },
    ],
  },
]);
