/* eslint-disable simple-import-sort/imports */
import { Button } from "@/components/ui/button";

export function QuotationsBar() {
  return (
    <div className="flex">
      <div className="flex items-center gap-2">
        <Button type="button" variant="outline" size="xs">
         Whirlpool
        </Button>
        <Button type="button" variant="outline" size="xs">
          Electrolux
        </Button>
        <Button type="button" variant="outline" size="xs">
          Esmaltec
        </Button>
        <Button type="button" variant="outline" size="xs">
          Friopeças/Dufrio/Frigelar
        </Button>
        <Button type="button" variant="outline" size="xs">
          Frionel
        </Button>
        <Button type="button" variant="outline" size="xs">
          Friorio
        </Button>
      </div>
    </div>
  );
}
