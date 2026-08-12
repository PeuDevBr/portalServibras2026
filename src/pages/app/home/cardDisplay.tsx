import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export function CardPisplay() {
  return (
    <>
      <ScrollArea className="h-screen">
        <div className="flex justify-center pt-32">
          <div className="grid max-w-[1440px] pt-12 md:grid-cols-2 lg:grid-cols-3">
            <Card className="mx-4 my-2 flex items-center border-2 md:border lg:min-w-80">
              <Button asChild>
                <Link
                  to={``}
                  className="m-2 flex min-h-28 min-w-32 justify-center rounded-md bg-white"
                >
                  <img
                    src={
                      "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/imageNotFound.png?alt=media&token=96a3d0f2-eca1-44e8-b65e-f39261fba4ea"
                    }
                    className="h-28 w-28"
                    alt=""
                  />
                </Link>
              </Button>
              <CardContent className="mt-2 flex w-full flex-col gap-2">
                <div className="flex justify-end text-xs">
                  <span>Brastemp/Consul</span>
                </div>
                <span className="text-xl font-bold">product.code</span>
                <p className="text-muted-foreground lg:text-sm">
                  RECIPIENTE BANDEJA DE EVAPORACAO
                </p>
              </CardContent>
            </Card>

            <Card className="mx-4 my-2 flex items-center border-2 md:border lg:min-w-80">
              <Button asChild>
                <Link
                  to={``}
                  className="m-2 flex min-h-28 min-w-32 justify-center rounded-md bg-white"
                >
                  <img
                    src={
                      "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/imageNotFound.png?alt=media&token=96a3d0f2-eca1-44e8-b65e-f39261fba4ea"
                    }
                    className="h-28 w-28"
                    alt=""
                  />
                </Link>
              </Button>
              <CardContent className="mt-2 flex w-full flex-col gap-2">
                <div className="flex justify-end text-xs">
                  <span>product.brand</span>
                </div>
                <span className="text-xl font-bold">product.code</span>
                <p className="text-muted-foreground lg:text-sm">
                  product?.name
                </p>
              </CardContent>
            </Card>

            <Card className="mx-4 my-2 flex items-center border-2 md:border lg:min-w-80">
              <Button asChild>
                <Link
                  to={``}
                  className="m-2 flex min-h-28 min-w-32 justify-center rounded-md bg-white"
                >
                  <img
                    src={
                      "https://firebasestorage.googleapis.com/v0/b/portalservibras.appspot.com/o/imageNotFound.png?alt=media&token=96a3d0f2-eca1-44e8-b65e-f39261fba4ea"
                    }
                    className="h-28 w-28"
                    alt=""
                  />
                </Link>
              </Button>
              <CardContent className="mt-2 flex w-full flex-col gap-2">
                <div className="flex justify-end text-xs">
                  <span>product.brand</span>
                </div>
                <span className="text-xl font-bold">product.code</span>
                <p className="text-muted-foreground lg:text-sm">
                  product?.name
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </ScrollArea>
    </>
  );
}
