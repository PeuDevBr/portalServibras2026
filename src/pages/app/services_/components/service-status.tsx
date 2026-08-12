interface ServiceStatusPropsType {
  status: string
}

const statusColorMap: { [key: string]: string } = {
  'Em atendimento': 'bg-slate-400',
  'Encerrada': 'bg-green-600',
}

export function ServiceStatus({ status }: ServiceStatusPropsType) {
  const colorClass = statusColorMap[status] || "bg-gray-200"; // Fallback color

  return (
    <div className="flex items-center gap-2">
      <span className={`h-2 w-2 rounded-full ${colorClass}`} />
    </div>
  );
}
