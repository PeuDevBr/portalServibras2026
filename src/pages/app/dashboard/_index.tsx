import { Helmet } from "react-helmet-async";

import { MonthCanceledOrdersAmountCard } from "./month-canceled-orders-amount-card";
import { MonthOrdersAmountCard } from "./month-orders-amount-card";
import { MonthReturnedOrdersAmountCard } from "./month-returned-orders-amount-card";
import { MonthRevenueCard } from "./month-revenue-card";
import { PopularProductsCharts } from "./popular-products-charts";
import { RevenueChart } from "./revenue-chart";

export function Dashboard() {
  return (
    <>
      <Helmet title="Dashboard" />

      <div className="flex flex-col gap-4 p-4 pt-36">
        <h1 className="text-3xl font-bold tracking-tight">Desempenho</h1>

        <div className="grid grid-cols-4 gap-4">
          <MonthRevenueCard />
          <MonthOrdersAmountCard />
          <MonthReturnedOrdersAmountCard />
          <MonthCanceledOrdersAmountCard />
        </div>

        <div className="grid grid-cols-9 gap-2">
          <RevenueChart />
          <PopularProductsCharts />
        </div>
      </div>
    </>
  );
}
