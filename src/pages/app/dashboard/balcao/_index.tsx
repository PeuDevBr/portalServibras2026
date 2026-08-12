import { Helmet } from "react-helmet-async";

import { RevenueChartBalcao } from "./revenue-chart";



export function DashboardBalcao() {
  return (
    <>
      <Helmet title="Dashboard" />

      <div className="flex flex-col gap-4 p-4 pt-36">
        <h1 className="text-3xl font-bold tracking-tight">
          Desempenho: Balcão/2025
        </h1>

        <div className="grid grid-cols-9 gap-2">
          <RevenueChartBalcao />
        </div>
      </div>
    </>
  );
}
