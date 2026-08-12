import { TableBody, TableCell, TableRow } from "@/components/ui/table";

const copperTable = [
  { id: "128", name: "Cobre 3/16", value: 15 },
  { id: "1002977", name: "Cobre 5/16", value: 22 },
  { id: "T195400", name: "Cobre 1/4", value: 15 },
  { id: "T195403", name: "Cobre 3/8", value: 27 },
  { id: "3097", name: "Cobre 1/2", value: 37 },
  { id: "100232676", name: "Cobre 5/8", value: 48 },
  { id: "3174", name: "Cobre 3/4", value: 54 },
];
export function CopperTable() {
  return (
    <TableBody>
      {copperTable.map((item, index) => {
        return (
          <TableRow key={index}>
            <TableCell className="font-mono text-xs font-medium">
              {item.name.toUpperCase()}
            </TableCell>
            <TableCell className="text-muted-foreground">10</TableCell>
            <TableCell>R$ {item.value}</TableCell>
            <TableCell className="font-medium">R$ {item.value * 10}</TableCell>
            <TableCell className="font-medium">1,90 KG</TableCell>
          </TableRow>
        );
      })}
    </TableBody>
  );
}
