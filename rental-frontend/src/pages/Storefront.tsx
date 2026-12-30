// Public page. It deliberately never requests customer data, and shows no driver licence or email.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import Scene from '../components/Scene'
import Photo from '../components/Photo'
import { money } from '../resources/config'
import type { Row } from '../api/resources'
import { loadRefs, useLoad } from '../resources/useData'

const links = [['fleet', 'Fleet'], ['steps', 'How it works'], ['drivers', 'Drivers'], ['reviews', 'Reviews'], ['faq', 'FAQ']]
const cta = 'rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-800'
const faqs = [
  ['How is the price calculated?', 'The estimate is the daily fee multiplied by the number of days. Staff confirm the final amount.'],
  ['Can I book a driver?', 'Yes. Our team can assign a driver to your trip.'],
  ['How do I change or cancel a booking?', 'Contact our staff with your booking number.'],
]

export default function Storefront() {
  const { data } = useLoad(() => loadRefs(['vehicle', 'driver', 'feedback', 'trip']), 'store')
  const navigate = useNavigate()
  const [type, setType] = useState('ALL')
  const [vehicleId, setVehicleId] = useState('')
  const [days, setDays] = useState('1')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('new')
  const [detail, setDetail] = useState<Row>()

  const vehicles = data?.vehicle ?? []
  const types = [...new Set(vehicles.map((v) => String(v.type).toUpperCase()))]
  const shown = vehicles
    .filter((v) => (type === 'ALL' || String(v.type).toUpperCase() === type) && `${v.vehicleName} ${v.type} ${v.model}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'low' ? Number(a.dailyFee) - Number(b.dailyFee) : sort === 'high' ? Number(b.dailyFee) - Number(a.dailyFee) : b.id - a.id))
  const scores = (data?.feedback ?? []).map((f) => Number(f.ratingScore)).map((n) => (n > 5 ? n / 20 : n)).filter((n) => n > 0)
  const stats = [
    data?.vehicle && [String(vehicles.length), 'Vehicles'],
    data?.driver && [String(data.driver.length), 'Drivers'],
    scores.length > 0 && [`${(scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1)} ★`, 'Average rating'],
  ].filter(Boolean) as string[][]
  const chosen = vehicles.find((v) => v.id === Number(vehicleId)) ?? vehicles[0]
  const count = Math.max(1, Math.floor(Number(days)) || 1)
  const reserve = (id: number) => navigate(`/admin/bookings/new?vehicleId=${id}&durationDays=${count}&status=PENDING`)

  return (
    <div className="bg-slate-50">
      <header className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-road-950/95 px-5 py-3 text-white">
        <a href="#top" className="font-display text-2xl font-bold">Drive<span className="text-plate">Deck</span></a>
        <nav className="hidden gap-6 text-sm md:flex">{links.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-plate">{label}</a>)}</nav>
        <Link to="/admin" className={cta}>Staff console</Link>
      </header>

      <section id="top" className="bg-road-950 px-5 pt-14 pb-8 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h1 className="text-5xl leading-none font-bold sm:text-7xl">Pick a ride. <span className="text-plate">Go anywhere.</span></h1>
              <p className="mt-5 max-w-md text-slate-300">Cars, vans and two-wheelers with clear daily prices, and drivers when you need one.</p>
              <a href="#fleet" className={`${cta} mt-6 inline-block`}>See the fleet</a>
              <dl className="mt-8 flex gap-8">
                {stats.map(([n, label]) => <div key={label}><dt className="sr-only">{label}</dt><dd className="text-3xl font-bold">{n}<span className="block text-xs font-normal text-slate-400">{label}</span></dd></div>)}
              </dl>
            </div>
            {chosen ? <Photo id={chosen.id} type={chosen.type} name={chosen.vehicleName} className="h-64 sm:h-80" fallback={<Scene />} /> : <Scene />}
          </div>
          {chosen && (
            <div className="mt-10 grid gap-3 rounded-2xl bg-white/10 p-4 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end">
              <label className="text-xs text-slate-300">Vehicle
                <select value={chosen.id} onChange={(e) => setVehicleId(e.target.value)} className="mt-1 w-full rounded-lg bg-road-900 p-2.5 text-sm text-white">
                  {vehicles.map((v) => <option key={v.id} value={v.id}>{String(v.vehicleName)} ({money(v.dailyFee)} per day)</option>)}
                </select>
              </label>
              <label className="text-xs text-slate-300">Days
                <input type="number" min="1" value={days} onChange={(e) => setDays(e.target.value)} className="mt-1 w-full rounded-lg bg-road-900 p-2.5 text-sm text-white" />
              </label>
              <p className="text-xs text-slate-300">Estimate<span className="block text-2xl font-bold text-plate">{money(Number(chosen.dailyFee) * count)}</span></p>
              <button onClick={() => reserve(chosen.id)} className={cta}>Reserve</button>
            </div>
          )}
        </div>
      </section>

      <Section id="fleet" title="Choose your vehicle">
        <div className="mb-5 flex flex-wrap gap-2">
          {['ALL', ...types].map((t) => (
            <button key={t} aria-pressed={type === t} onClick={() => setType(t)} className={`rounded-full px-4 py-1.5 text-xs font-bold ${type === t ? 'bg-road-950 text-white' : 'bg-surface'}`}>{t}</button>
          ))}
        </div>
        <div className="mb-5 flex flex-wrap gap-3">
          <input type="search" aria-label="Search vehicles" placeholder="Search by name or type" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full max-w-xs rounded-full border border-slate-300 bg-surface px-4 py-2 text-sm" />
          <select aria-label="Sort vehicles" value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-slate-300 bg-surface px-4 py-2 text-sm">
            <option value="new">Newest first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
          </select>
        </div>
        {data?.vehicle && shown.length === 0 && <p className="text-slate-500">No vehicles match.</p>}
        {data && !data.vehicle && <p className="text-red-700">Vehicles cannot be loaded right now.</p>}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((v) => (
            <li key={v.id} className="rounded-2xl border border-slate-200 bg-surface p-5">
              <Photo id={v.id} type={v.type} name={v.vehicleName} />
              <div className="mt-3 flex items-end justify-between gap-3">
                <div><h3 className="text-xl font-bold">{String(v.vehicleName)}</h3><p className="text-sm text-slate-500">{String(v.type)}, {String(v.model)}</p></div>
                <p className="text-right text-xl font-bold">{money(v.dailyFee)}<span className="block text-xs font-normal text-slate-500">per day</span></p>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => reserve(v.id)} className={`${cta} flex-1`}>Reserve now</button>
                <button onClick={() => setDetail(v)} className="rounded-full border border-slate-300 px-4 text-sm font-semibold">Details</button>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {detail && (
        <Modal title={String(detail.vehicleName)} onClose={() => setDetail(undefined)}>
          <div className="mt-4"><Photo id={detail.id} type={detail.type} name={detail.vehicleName} className="h-56" /></div>
          <dl className="mt-4 divide-y divide-slate-200 text-sm">
            {[['Type', detail.type], ['Model', detail.model], ['Per day', money(detail.dailyFee)], ['3 days (estimate)', money(Number(detail.dailyFee) * 3)], ['7 days (estimate)', money(Number(detail.dailyFee) * 7)]].map(([k, v]) => (
              <div key={String(k)} className="flex justify-between py-2"><dt className="text-slate-500">{String(k)}</dt><dd className="font-semibold">{String(v)}</dd></div>
            ))}
          </dl>
          <button onClick={() => reserve(detail.id)} className={`${cta} mt-4 w-full`}>Reserve now</button>
        </Modal>
      )}

      <Section id="steps" title="On the road in three steps">
        <ol className="grid gap-5 md:grid-cols-3">
          {[['Pick a vehicle', 'Compare types and daily prices.'], ['Choose your days', 'See the estimate before you reserve.'], ['Collect and drive', 'Staff confirm your booking and hand over.']].map(([h, p], i) => (
            <li key={h} className="rounded-2xl border border-slate-200 bg-surface p-6">
              <span className="text-4xl font-bold text-indigo-600">{i + 1}</span><h3 className="mt-2 text-lg font-bold">{h}</h3><p className="text-sm text-slate-500">{p}</p>
            </li>
          ))}
        </ol>
      </Section>

      {!!data?.driver?.length && (
        <Section id="drivers" title="Meet our drivers">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.driver.map((d) => (
              <li key={d.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-surface p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">{String(d.name).slice(0, 2).toUpperCase()}</span>
                <div><h3 className="font-bold">{String(d.name)}</h3><p className="text-sm text-slate-500">{String(d.specialization)}</p></div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {!!data?.feedback?.length && (
        <Section id="reviews" title="What riders say">
          <ul className="grid gap-5 md:grid-cols-3">
            {data.feedback.slice(-6).reverse().map((f) => {
              const n = Number(f.ratingScore)
              const stars = Math.min(5, Math.max(0, Math.round(n > 5 ? n / 20 : n) || 0))
              return (
                <li key={f.id} className="rounded-2xl bg-road-950 p-5 text-white">
                  <p role="img" aria-label={`${stars} out of 5`} className="text-plate">{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</p>
                  <p className="mt-3 break-words">{String(f.comments)}</p>
                  <p className="mt-3 text-xs text-slate-400">{String(data.trip?.find((t) => t.id === Number(f.tripId))?.title ?? '')} {String(f.feedbackDate)}</p>
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      <Section id="faq" title="Common questions">
        <div className="max-w-2xl space-y-3">
          {faqs.map(([q, a]) => <details key={q} className="rounded-xl border border-slate-200 bg-surface p-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-sm text-slate-500">{a}</p></details>)}
        </div>
      </Section>

      <footer className="bg-road-950 px-5 py-12 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to take the wheel?</h2>
        <a href="#fleet" className={`${cta} mt-5 inline-block`}>Reserve a vehicle</a>
        <p className="mt-6 text-sm text-slate-400">DriveDeck vehicle rental</p>
      </footer>
    </div>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 px-5 py-14">
      <div className="mx-auto max-w-6xl"><h2 className="mb-6 text-3xl font-bold sm:text-4xl">{title}</h2>{children}</div>
    </section>
  )
}
