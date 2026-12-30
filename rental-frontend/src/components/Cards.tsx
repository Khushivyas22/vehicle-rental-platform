// Card layouts for the records that read better as cards than as table rows.
import type { ReactNode } from 'react'
import type { Resource, Row } from '../api/resources'
import { money } from '../resources/config'
import { refLabel, type Refs } from '../resources/useData'
import Photo from './Photo'
import Plate from './Plate'
import { card } from './ui'

export const cardResources: Resource[] = ['vehicle', 'customer', 'driver', 'feedback']

const initials = (name: unknown) =>
  String(name ?? '?').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

const Avatar = ({ name }: { name: unknown }) => (
  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-road-900 font-display text-lg text-plate">{initials(name)}</span>
)

function Rating({ score }: { score: unknown }) {
  const n = Number(score)
  if (!Number.isInteger(n) || n < 1 || n > 5) return <span className="text-sm">{String(score ?? '')}</span>
  return (
    <span role="img" aria-label={`${n} out of 5`} className="text-xl tracking-wider text-amber-500">
      {'★'.repeat(n)}<span className="text-slate-300">{'★'.repeat(5 - n)}</span>
    </span>
  )
}

function body(resource: Resource, row: Row, refs: Refs): ReactNode {
  if (resource === 'vehicle') {
    return (
      <>
        <div className="-mx-5 -mt-5 mb-4 rounded-t-xl bg-gradient-to-b from-indigo-50 to-surface px-5 pt-4"><Photo id={row.id} type={row.type} name={row.vehicleName} /></div>
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xl font-semibold">{String(row.vehicleName)}</h2>
          <Plate resource={resource} id={row.id} />
        </div>
        <p className="text-sm text-slate-500">{String(row.type)}, model {String(row.model)}</p>
        <p className="mt-3 font-display text-2xl font-semibold">{money(row.dailyFee)} <span className="text-sm font-normal text-slate-500">per day</span></p>
      </>
    )
  }
  if (resource === 'feedback') {
    return (
      <>
        <div className="flex items-center justify-between"><Rating score={row.ratingScore} /><Plate resource={resource} id={row.id} /></div>
        <p className="mt-3 break-words">{String(row.comments ?? '')}</p>
        <p className="mt-3 text-sm text-slate-500">{refLabel(refs, 'customer', row.customerId)} on {String(row.feedbackDate)}</p>
        <p className="text-sm text-slate-500">{refLabel(refs, 'trip', row.tripId)}, booking #{String(row.bookingId)}</p>
      </>
    )
  }
  const details = resource === 'customer'
    ? [['Email', row.email], ['Mobile', row.mobile]]
    : [['Email', row.email], ['Licence', row.licenseNumber], ['Specialisation', row.specialization]]
  return (
    <>
      <div className="flex items-center gap-3">
        <Avatar name={row.name} />
        <div className="min-w-0 flex-1"><h2 className="truncate text-xl font-semibold">{String(row.name)}</h2><Plate resource={resource} id={row.id} /></div>
      </div>
      <dl className="mt-4 space-y-1 text-sm">
        {details.map(([label, v]) => (
          <div key={String(label)} className="flex justify-between gap-3"><dt className="text-slate-500">{String(label)}</dt><dd className="min-w-0 break-words">{String(v ?? '')}</dd></div>
        ))}
      </dl>
    </>
  )
}

export default function Cards({ resource, rows, refs, actions }: { resource: Resource; rows: Row[]; refs: Refs; actions: (row: Row) => ReactNode }) {
  return (
    <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {rows.map((row) => (
        <li key={row.id} className={`${card} flex flex-col p-5`}>
          {body(resource, row, refs)}
          <div className="mt-auto pt-4">{actions(row)}</div>
        </li>
      ))}
    </ul>
  )
}
