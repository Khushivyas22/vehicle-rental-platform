import { Link } from 'react-router-dom'
import type { Resource, Row } from '../api/resources'
import { Bars, Donut, Trend } from '../components/Charts'
import Icon from '../components/Icon'
import Plate from '../components/Plate'
import { card, Loading, primary, value } from '../components/ui'
import { configs, money } from '../resources/config'
import { loadRefs, refLabel, useLoad, type Refs } from '../resources/useData'

export default function Dashboard() {
  const all = Object.values(configs)
  const { data } = useLoad(() => loadRefs(all.map((c) => c.resource)), 'dashboard')
  const paid = data?.payment?.filter((p) => String(p.status).toUpperCase() === 'PAID').reduce((sum, p) => sum + (Number(p.amount) || 0), 0)

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <Link to="/admin/bookings/new" className={primary}>Add booking</Link>
      </div>
      {!data ? <Loading /> : (
        <>
          <section className="mt-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-road-900 p-6 text-white">
            <div>
              <p className="text-sm text-white/75">Total paid</p>
              <p className="font-display text-4xl font-semibold text-plate">{paid === undefined ? 'Not available' : money(paid)}</p>
            </div>
            <p className="text-sm text-white/75">
              {data.booking ? `Bookings waiting for confirmation: ${data.booking.filter((b) => String(b.status).toUpperCase() === 'PENDING').length}` : 'Booking service not available'}
            </p>
          </section>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[['/admin/customers', 'Add customer'], ['/admin/vehicles', 'Add vehicle'], ['/admin/payments', 'Add payment'], ['/admin/trips', 'Add trip']].map(([path, label]) => (
              <Link key={path} to={`${path}/new`} className={`${card} flex items-center gap-3 p-4 text-sm font-semibold hover:border-indigo-600`}>
                <span className="rounded-lg bg-indigo-50 p-2 text-indigo-700"><Icon name={path} /></span>{label}
              </Link>
            ))}
          </div>

          <div className={`${card} mt-4 grid grid-cols-2 gap-px overflow-hidden !bg-slate-200 sm:grid-cols-4 2xl:grid-cols-7`}>
            {all.map((c, i) => (
              <Link key={c.resource} to={c.path} className={`bg-surface p-4 hover:bg-indigo-50 ${i === 6 ? 'col-span-2 2xl:col-span-1' : ''}`}>
                <span className="flex items-center gap-2 text-sm text-slate-500"><Icon name={c.path} className="h-4 w-4" />{c.title}</span>
                <span className="mt-1 block font-display text-3xl font-semibold">{data[c.resource]?.length ?? <span className="text-sm text-red-700">Not available</span>}</span>
              </Link>
            ))}
          </div>

          <div className="mt-4">
            <Trend title="Paid amount by date" points={data.payment && byDate(data.payment)} />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Donut title="Bookings by status" empty="No bookings yet."
              points={data.booking && count(data.booking.map((b) => String(b.status ?? '').toUpperCase() || 'NOT SET'))} />
            <Bars title="Most booked vehicles" empty="No bookings yet."
              points={data.booking && count(data.booking.map((b) => refLabel(data, 'vehicle', b.vehicleId))).slice(0, 5)} />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Latest title="Latest bookings" resource="booking" refs={data}
              line={(r) => `${refLabel(data, 'customer', r.customerId)}, ${refLabel(data, 'vehicle', r.vehicleId)}`} />
            <Latest title="Latest trips" resource="trip" refs={data}
              line={(r) => `${r.title}, ${refLabel(data, 'driver', r.driverId)}`} />
          </div>
        </>
      )}
    </>
  )
}

function Latest({ title, resource, refs, line }: { title: string; resource: Resource; refs: Refs; line: (row: Row) => string }) {
  const rows = refs[resource]?.slice().sort((a, b) => b.id - a.id).slice(0, 5)
  const status = configs[resource].fields.find((f) => f.name === 'status')
  return (
    <section className={`${card} p-5`}>
      <h2 className="text-xl font-semibold">{title}</h2>
      {!rows ? <p className="mt-3 text-sm text-red-700">Service not available.</p> : rows.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">None yet.</p>
      ) : (
        <ul className="mt-2 divide-y divide-slate-100">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center gap-3 py-3 text-sm">
              <Plate resource={resource} id={r.id} />
              <span className="min-w-0 flex-1 truncate">{line(r)}</span>
              {status ? value(status, r) : <span className="text-slate-500">{String(r.dueDate)}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** Counts equal values, largest first. */
function count(values: string[]) {
  const totals = new Map<string, number>()
  values.forEach((v) => totals.set(v, (totals.get(v) ?? 0) + 1))
  return [...totals].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value)
}

function byDate(payments: Row[]) {
  const totals = new Map<string, number>()
  payments.filter((p) => String(p.status).toUpperCase() === 'PAID')
    .forEach((p) => totals.set(String(p.paymentDate), (totals.get(String(p.paymentDate)) ?? 0) + (Number(p.amount) || 0)))
  return [...totals].sort().slice(-10).map(([label, value]) => ({ label, value, text: money(value) }))
}
