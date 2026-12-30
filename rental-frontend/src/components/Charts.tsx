// One series per chart, so one colour and no legend. Every bar shows its value.
import { card } from './ui'

export type Point = { label: string; value: number; text?: string }

export function Bars({ title, points, empty }: { title: string; points?: Point[]; empty: string }) {
  const max = Math.max(1, ...(points ?? []).map((p) => p.value))
  return (
    <section className={`${card} p-5`}>
      <h2 className="text-xl font-semibold">{title}</h2>
      {!points ? <p className="mt-3 text-sm text-red-700">Service not available.</p> : points.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">{empty}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {points.map((p) => (
            <li key={p.label} title={`${p.label}: ${p.text ?? p.value}`} className="grid grid-cols-[7rem_1fr_auto] items-center gap-3 text-sm">
              <span className="truncate text-slate-600">{p.label}</span>
              <span className="h-4"><span className="block h-full rounded-r bg-indigo-600" style={{ width: `${(p.value / max) * 100}%` }} /></span>
              <span className="font-semibold tabular-nums">{p.text ?? p.value}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export function Trend({ title, points }: { title: string; points?: Point[] }) {
  const max = Math.max(1, ...(points ?? []).map((p) => p.value))
  const at = (p: Point, i: number) => [points!.length === 1 ? 300 : 20 + (i * 560) / (points!.length - 1), 130 - (p.value / max) * 110]
  return (
    <section className={`${card} p-5`}>
      <h2 className="text-xl font-semibold">{title}</h2>
      {!points ? <p className="mt-3 text-sm text-red-700">Service not available.</p> : points.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">No paid payments yet.</p>
      ) : (
        <>
          <svg viewBox="0 0 600 140" className="mt-3 w-full" role="img" aria-label={points.map((p) => `${p.label} ${p.text}`).join(', ')}>
            <line x1="20" x2="580" y1="130" y2="130" className="stroke-slate-200" />
            <polyline fill="none" stroke="#e8590c" strokeWidth="2.5" points={points.map((p, i) => at(p, i).join(',')).join(' ')} />
            {points.map((p, i) => (
              <circle key={p.label} cx={at(p, i)[0]} cy={at(p, i)[1]} r="5" fill="#e8590c"><title>{`${p.label}: ${p.text}`}</title></circle>
            ))}
          </svg>
          <div className="flex justify-between text-xs text-slate-500">
            <span>{points[0].label}</span><span>Highest: {points.reduce((a, b) => (b.value > a.value ? b : a)).text}</span><span>{points.at(-1)!.label}</span>
          </div>
        </>
      )}
    </section>
  )
}

const colours: Record<string, string> = { CONFIRMED: '#16a34a', PENDING: '#d97706', COMPLETED: '#2563eb', CANCELLED: '#dc2626' }

export function Donut({ title, points, empty }: { title: string; points?: Point[]; empty: string }) {
  const total = (points ?? []).reduce((sum, p) => sum + p.value, 0)
  let before = 0
  return (
    <section className={`${card} p-5`}>
      <h2 className="text-xl font-semibold">{title}</h2>
      {!points ? <p className="mt-3 text-sm text-red-700">Service not available.</p> : total === 0 ? (
        <p className="mt-3 text-sm text-slate-500">{empty}</p>
      ) : (
        <div className="mt-4 flex items-center gap-6">
          <svg viewBox="0 0 42 42" className="h-32 w-32 shrink-0 -rotate-90" aria-hidden="true">
            {points.map((p) => {
              const share = (p.value / total) * 100
              const offset = -before
              before += share
              return <circle key={p.label} cx="21" cy="21" r="15.915" fill="none" strokeWidth="6" stroke={colours[p.label] ?? '#64748b'}
                strokeDasharray={`${Math.max(share - 0.8, 0.2)} ${100 - Math.max(share - 0.8, 0.2)}`} strokeDashoffset={offset} />
            })}
          </svg>
          <ul className="flex-1 space-y-2 text-sm">
            {points.map((p) => (
              <li key={p.label} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colours[p.label] ?? '#64748b' }} />
                <span className="text-slate-600">{p.label}</span><span className="ml-auto font-semibold">{p.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
