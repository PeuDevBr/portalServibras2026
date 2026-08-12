interface OrderStatusPropsType {
  status: string
}

const statusColorMap: { [key: string]: string } = {
  'Aguardando envio': 'bg-slate-400',
  'Pedido enviado': 'bg-green-600',
  'Bloqueio financeiro': 'bg-red-600',
  'Retido na transportadora': 'bg-orange-600',
  'Retenção fiscal': 'bg-yellow-600',
  'Entrega parcial': 'bg-blue-300',
  'Pedido entregue': 'bg-blue-600',
}

export function OrderStatus({ status }: OrderStatusPropsType) {
  const colorClass = statusColorMap[status] || 'bg-gray-200' // Fallback color

  return (
    <div className="flex items-center gap-2">
      <span className={`h-2 w-2 rounded-full ${colorClass}`} />
    </div>
  )
}
