/** biome-ignore-all lint/suspicious/noExplicitAny: <error> */
import { BarChart } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import colors from "tailwindcss/colors";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const data = [
  { product: "Oficina", amount: 81 },
  { product: "Split", amount: 52 },
  { product: "Atendendimento", amount: 113 },
];

const COLORS = [
  colors.sky[500],
  colors.amber[500],
  colors.violet[400],
  colors.emerald[400],
  colors.rose[400],
];

export function PopularProductsCharts() {
  return (
    <Card className="col-span-3">
      <CardHeader className="flex-row items-center justify-between pb-8">
        <CardTitle className="text-lg font-medium">
          Serviços por setor (mês)
        </CardTitle>

        <BarChart />
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart style={{ fontSize: 12 }}>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="product"
              width={80}
              cx="50%"
              cy="50%"
              outerRadius={86}
              innerRadius={64}
              strokeWidth={8}
              labelLine={false}
              label={(props) => {
                const {
                  cx,
                  cy,
                  midAngle,
                  innerRadius,
                  outerRadius,
                  value,
                  index,
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                } = props as any;

                const RADIAN = Math.PI / 160;
                const radius = 12 + innerRadius + (outerRadius - innerRadius);
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    className="fill-muted-foreground text-xs"
                    textAnchor={x > cx ? "start" : "end"}
                    dominantBaseline="central"
                  >
                    {/* 10 - se o produto tiver mais que 10 caracteres coloca ... */}
                    {data[index].product.length > 10
                      ? data[index].product.substring(0, 10).concat("…")
                      : data[index].product}{" "}
                    ({String(value)})
                  </text>
                );
              }}
            >
              {data.map((_, index) => {
                return (
                  <Cell
                    key={`cell-${
                      // biome-ignore lint/suspicious/noArrayIndexKey: <error>
                      index
                    }`}
                    fill={COLORS[index]}
                    className="hover:opacity-80 dark:stroke-gray-950"
                  />
                );
              })}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
