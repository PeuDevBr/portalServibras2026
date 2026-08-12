import { Hourglass } from "lucide-react";

// import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";

export function ServiceDashboard() {
  return (
    <div className="pt-36">
      <Card>
        <CardHeader>
          <div className="flex flex-row items-center">
            <Hourglass size={32} />
            <Hourglass size={32} />
            <Hourglass />
            <Hourglass />
            <span>0</span>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
}
