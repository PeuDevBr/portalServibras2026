/* eslint-disable simple-import-sort/imports */
"use client";

import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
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
    color: "red",
  },
} satisfies ChartConfig;

export function ChartBarLabel() {
  const { servicesList, getServiceList } = useContext(ActiveServicesContext);

  useEffect(() => {
    getServiceList();
  }, [getServiceList]);

  const technicalCount = servicesList.reduce<Record<string, number>>(
    (acc, item) => {
      const technical = item.technical;
      acc[technical] = (acc[technical] || 0) + 1;
      return acc;
    },
    {},
  );

  const result = Object.entries(technicalCount)
    .map(([department, quant]) => ({
      department,
      quant,
    }))
    .sort((a, b) => b.quant - a.quant); // ordena do maior para o menor

  return (
    <Card>
      <CardHeader>
        <CardTitle>Progresso Técnico</CardTitle>
        <CardDescription>Junho 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            className="pt-8"
            accessibilityLayer
            data={result}
            margin={{
              top: 20,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="department"
              tickLine={false}
              tickMargin={6}
              axisLine={false}
              fontSize={16}
              tickFormatter={(value) => value.slice(0, 4)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="quant" fill="gray" radius={8}>
              <LabelList
                position="top"
                offset={8}
                className="fill-foreground"
                fontSize={14}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
