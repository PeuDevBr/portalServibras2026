import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function UpdateOrderTracking({ order }: any) {
  return (
    <Card className="overflow-hidden bg-neutral-950">
      <CardHeader>
        <CardTitle className="pb-8">Acompanhamento do pedido</CardTitle>
      </CardHeader>
      <CardContent>
        {order.statusList && order.statusList.length > 0 ? (
          <div>
            {order.statusList.map((statusOrder: any) => (
              <div key={statusOrder.status} className="pb-2">
                <div className="flex justify-between pb-2">
                  <span>{statusOrder.status}</span>
                  <span>{statusOrder.date}</span>
                </div>
                <Separator />
              </div>
            ))}
          </div>
        ) : (
          <span>Nenhum status de acompanhamento disponível.</span>
        )}
      </CardContent>
    </Card>
  );
}
