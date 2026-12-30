// Record numbers are drawn like vehicle number plates.
const codes: Record<string, string> = { customer: 'CU', vehicle: 'VH', driver: 'DR', booking: 'BK', payment: 'PY', trip: 'TR', feedback: 'FB' }

export default function Plate({ resource, id }: { resource: string; id: number }) {
  return (
    <span className="inline-block rounded border-2 border-road-950 bg-plate px-1.5 font-display text-xs font-semibold whitespace-nowrap text-road-950">
      {codes[resource]} {String(id).padStart(3, '0')}
    </span>
  )
}
