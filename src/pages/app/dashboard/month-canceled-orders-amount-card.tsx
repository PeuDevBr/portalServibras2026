import { CircleX } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MonthCanceledOrdersAmountCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-semibold">
          Orçamentos não aprovados (mês)
        </CardTitle>
        <CircleX className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="text-2xl font-bold tracking-tight">26</p>
        <p className="text-sm text-muted-foreground">
          <span className="text-rose-500 dark:text-rose-400">+3% {""}</span>
          em relação ao mês anterior
        </p>
      </CardContent>
    </Card>
  );
}
