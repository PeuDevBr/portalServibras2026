import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { UploadImage } from "../../products/components/uploadImage";

export function UpdateOrderFiles({order, setUrl}: any) {
  return (
    <Card
      className="overflow-hidden bg-neutral-950"
      x-chunk="dashboard-07-chunk-4"
    >
      <CardHeader>
        <CardTitle>Arquivo do pedido</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          {order && (
            <div className="grid gap-2">
              {order.url && (
                <Button asChild>
                  <Link to={order.url} target="_blank">
                    Visualizar pedido
                  </Link>
                </Button>
              )}
            </div>
          )}
          <div className="mt-2 grid grid-cols-3 gap-2">
            {order && (
              <UploadImage id="uploadInput" setUrl={setUrl} urlId={order.id} />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
