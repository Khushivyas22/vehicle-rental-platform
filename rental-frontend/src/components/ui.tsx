import type { ReactNode } from 'react'
import type { Row } from '../api/resources'
import type { Field } from '../resources/config'
import { money } from '../resources/config'
import { refLabel, type Refs } from '../resources/useData'

export const button = 'rounded-lg border border-slate-300 bg-surface px-3 py-1.5 text-sm hover:bg-slate-100 disabled:opacity-60'
export const primary = 'rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60'
export const input = 'mt-1 w-full rounded-lg border border-slate-300 bg-surface px-3 py-2 text-base outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200'
export const card = 'rounded-xl border border-slate-200 bg-surface'

export const Loading = () => <p role="status" className="mt-6 text-slate-500">Loading…</p>

export function ErrorBox({ text, retry }: { text: string; retry?: () => void }) {
  return (
    <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      {text} {retry && <button onClick={retry} className="ml-2 underline">Try again</button>}
    </div>
  )
}

const tones: Record<string, string> = {
  CONFIRMED: 'bg-green-100 text-green-800', PAID: 'bg-green-100 text-green-800', COMPLETED: 'bg-slate-200 text-slate-700',
  PENDING: 'bg-amber-100 text-amber-900', CANCELLED: 'bg-red-100 text-red-800', FAILED: 'bg-red-100 text-red-800',
  REFUNDED: 'bg-sky-100 text-sky-800',
}

export function value(field: Field, row: Row, refs?: Refs): ReactNode {
  const v = row[field.name]
  if (field.ref) return refLabel(refs, field.ref, v)
  if (field.money) return money(v)
  if (field.name === 'status') {
    return <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${tones[String(v).toUpperCase()] ?? 'bg-slate-100'}`}>{String(v ?? '')}</span>
  }
  return String(v ?? '')
}
