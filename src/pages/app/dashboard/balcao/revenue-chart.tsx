import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import colors from "tailwindcss/colors";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const data = [
  { date: "Janeiro", valor: 44821 },
  { date: "Fevereiro", valor: 37554 },
  { date: "Março", valor: 41559},
  { date: "Abril", valor: 34550 },
  { date: "Maio", valor: 36648 },
  { date: "Junho", valor: 34619 },
  { date: "Julho", valor: 36353 },
  { date: "Agosto", valor: 23871 },
  { date: "Setembro", valor: 22202 },
];

export function RevenueChartBalcao() {
  return (
    <Card className="col-span-9">
      <CardHeader className="flex-row items-center justify-between pb-8">
        <div className="space-y-1">
          <CardTitle className="text-lg font-medium">
            Receita no período
          </CardTitle>
          <CardDescription>Receita mensal no período</CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data} style={{ fontSize: 12 }}>
            <XAxis dataKey="date" axisLine={false} tickLine={false} dy={16} />

            <YAxis
              stroke="#888"
              axisLine={false}
              tickLine={false}
              width={80}
              tickFormatter={(value: number) =>
                value.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })
              }
            />

            <CartesianGrid
              className="stroke-gray-600"
              strokeDasharray="4 4"
              vertical={false}
            />

            <Line
              type="linear"
              strokeWidth={2}
              dataKey="valor"
              stroke={colors.violet["500"]}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937", // cor de fundo (ex: gray-800)
                borderRadius: "12px",
                border: "none",
                color: "#fff", // cor do texto
              }}
              labelStyle={{ color: "#a5b4fc", fontWeight: "bold" }} // título
              itemStyle={{ color: "#facc15" }} // cor dos valores
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
