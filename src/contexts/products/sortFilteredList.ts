export function SortFilteredList(
  list: any,
  priority = [
    "placa",
    "controle",
    "interface",
    "termostato",
    "sensor",
    "fusivel",
    "fusível",
    "ventilador",
    "válvula",
    "valvula",
    "trava",
    "bomba",
    "atuador",
    "pressostato",
    "capa",
    "tubula",
    "compressor"
  ],
) {
  return [...list].sort((a, b) => {
    const aLower = a.name.toLowerCase();
    const bLower = b.name.toLowerCase();

    const indexA = priority.findIndex((p) => aLower.includes(p));
    const indexB = priority.findIndex((p) => bLower.includes(p));

    const priorityA = indexA === -1 ? 999 : indexA;
    const priorityB = indexB === -1 ? 999 : indexB;

    if (priorityA !== priorityB) return priorityA - priorityB;

    return a.name.localeCompare(b.name);
  });
}
