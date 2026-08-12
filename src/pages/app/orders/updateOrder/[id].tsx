/* eslint-disable simple-import-sort/imports */
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ActiveOrdersContext } from "@/contexts/orders/activeOrdersContext";
import { HomeLayout } from "@/pages/_layouts/headerLayout";

import { toast, Toaster } from "sonner";
import { UpdateOrderDetails } from "./updateOrderDetails";
import { UpdateOrderStatus } from "./updateOrderStatus";
import { UpdateOrderFiles } from "./updateOrderFiles";
import { zodResolver } from "@hookform/resolvers/zod";
import { UpdateOrderTracking } from "./updateOrderTracking";

const newOrderProps = z.object({
  orderNumber: z.string(),
  status: z.string(),
  supplier: z.string(),
  description: z.string(),
  amount: z.string(),
  id: z.string(),
});

type newOrderForm = z.infer<typeof newOrderProps>;

interface Order {
  id: string;
  orderDate: string;
  orderNumber: string;
  status: string;
  statusList: string[];
  supplier: string;
  url: string;
  description?: string;
  amount?: string;
}

interface UpdateFormTypes {
  orderNumber: string;
  description: string;
  status: string;
  amount: string;
  supplier: string;
}

export function UpdateOrder() {
  const { ordersList, updateOrder, archiveOrder, deleteOrder } =
    useContext(ActiveOrdersContext);

  const navigate = useNavigate();

  const { id } = useParams();
  const order = ordersList.find((order: Order) => order?.orderNumber === id);

  const [url, setUrl] = useState<string>("");

  const form = useForm<newOrderForm>({
    resolver: zodResolver(newOrderProps),
    mode: "onChange",
    defaultValues: {
      supplier: order?.supplier,
      orderNumber: order?.orderNumber,
      status: order?.status,
      description: order?.description,
      amount: order?.amount,
      id: order?.id,
    },
  });

  async function handleUpdateOrder({
    orderNumber,
    description,
    status,
    amount,
    supplier,
  }: UpdateFormTypes) {
    try {
      if (order) {
        let updatedStatusList = [];

        if (order.statusList) {
          updatedStatusList =
            order.status !== status
              ? [
                  ...order.statusList,
                  { status, date: new Date().toLocaleDateString("pt-BR") },
                ]
              : order.statusList;
        } else {
          updatedStatusList = [
            {
              date: new Date().toLocaleDateString("pt-BR"),
              status,
            },
          ];
        }

        updateOrder({
          ...order,
          supplier,
          orderNumber,
          description,
          amount,
          status,
          statusList: updatedStatusList,
          url: url || order.url,
        });
      }

      navigate("/orders");
    } catch (error) {
      console.error(`Error aqui: ${error}`);
    }
  }

  function handleArchiveOrder(order: Order) {
    if (order.status !== "Pedido entregue") {
      toast.error("Pedido não entreque!", {
        action: {
          label: "Fechar",
          onClick: () => console.log("Fechar"),
        },
      });
    } else {
      archiveOrder(order);
    }
  }

  function handleDeleteOrder(order: Order) {
    if (
      order.status !== "Aguardando envio" &&
      order.status !== "Sem estoque" &&
      order.status !== "Bloqueio financeiro"
    ) {
      toast.warning("Entrega em andamento, não pode ser excluído!");
    } else {
      toast.custom(
        (t) => (
          <div className="flex flex-col gap-2 rounded-lg bg-white p-4 text-black shadow-lg">
            <span className="text-xs font-bold text-red-500">
              Confirmar exclusão do pedido:
            </span>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  deleteOrder(order.id);
                  navigate("/orders");
                  toast.dismiss(t); // fecha o toast
                }}
                className="rounded bg-red-500 px-3 py-1 text-xs text-white hover:bg-red-600"
              >
                Excluir
              </button>
              <button
                onClick={() => {
                  toast.dismiss(t); // fecha o toast
                }}
                className="rounded bg-black px-3 py-1 text-xs text-white hover:bg-gray-700"
              >
                Voltar
              </button>
            </div>
          </div>
        ),
        { duration: Infinity },
      );
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HomeLayout />
      <Toaster richColors position="top-right" />
      <div className="flex min-h-screen w-full flex-col pt-32">
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <form onSubmit={form.handleSubmit(handleUpdateOrder)}>
            <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
              <div className="mx-auto grid max-w-[59rem] flex-1 auto-rows-max gap-4">
                <div className="flex items-center gap-4">
                  <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                    Atualizar pedido
                  </h1>
                  <div className="hidden items-center gap-2 md:ml-auto md:flex">
                    <Button variant="outline" size="sm" type="button" asChild>
                      <Link to={"/orders"}>Voltar</Link>
                    </Button>
                    <Button
                      size="sm"
                      type="submit"
                      disabled={!form.formState.isValid}
                    >
                      Salvar pedido
                    </Button>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
                  <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                    <UpdateOrderDetails order={order} form={form} />
                    <UpdateOrderTracking order={order} />
                  </div>
                  <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                    <UpdateOrderFiles order={order} setUrl={setUrl} />

                    <UpdateOrderStatus form={form} />

                    <Card
                      className="overflow-hidden bg-neutral-950"
                      x-chunk="dashboard-07-chunk-4"
                    >
                      <CardContent>
                        {order && (
                          <div className="flex justify-around gap-4 pt-6">
                            <Button
                              className="min-w-28"
                              type="button"
                              onClick={() => handleArchiveOrder(order)}
                            >
                              Arquivar
                            </Button>
                            <Button
                              className="min-w-28"
                              variant={"destructive"}
                              type="button"
                              onClick={() => handleDeleteOrder(order)}
                            >
                              Excluir
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 md:hidden">
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/orders">Descartar</Link>
                  </Button>
                  <Button
                    size="sm"
                    type="submit"
                    disabled={!form.formState.isValid}
                  >
                    Salvar Produto
                  </Button>
                </div>
              </div>
            </main>
          </form>
        </div>
      </div>
    </>
  );
}
