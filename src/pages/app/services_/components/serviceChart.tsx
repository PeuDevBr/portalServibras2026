/* eslint-disable simple-import-sort/imports */
import { TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useContext, useEffect } from "react";
import { ActiveServicesContext } from "@/contexts/services/activeServicesContext";

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--chart-2))",
  },
  mobile: {
    label: "Mobile",
    color: "hsl(var(--chart-2))",
  },
  label: {
    color: "hsl(var(--background))",
  },
} satisfies ChartConfig;

export function ServiceChart() {
  const { servicesList, getServiceList } = useContext(ActiveServicesContext);

  useEffect(() => {
    getServiceList();
  }, [getServiceList]);

  const departmentCount = servicesList.reduce<Record<string, number>>(
    (acc, item) => {
      const department = item.department;
      acc[department] = (acc[department] || 0) + 1;
      return acc;
    },
    {},
  );

  const result = Object.entries(departmentCount).map(([department, count]) => ({
    department,
    count,
  }));

  console.log(result);

  return (
    <Card>
      <CardHeader>
        <CardTitle>O´S por Setor</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer className="max-h-[150px]" config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={result}
            layout="vertical"
            margin={{
              right: 32,
            }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="department"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
              hide
            />
            <XAxis dataKey="count" type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar
              dataKey="count"
              layout="vertical"
              fill="gray"
              radius={4}
            >
              <LabelList
                dataKey="department"
                position="insideLeft"
                offset={8}
                className="fill-[white]"
                fontSize={14}
              />
              <LabelList
                dataKey="count"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={16}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter>
    </Card>
  );
}
