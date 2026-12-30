import { Link, useParams } from 'react-router-dom'
import { api, type Resource } from '../api/resources'
import { button, card, ErrorBox, Loading, value } from '../components/ui'
import { configs } from '../resources/config'
import { loadRefs, useLoad } from '../resources/useData'

export default function BookingDetail() {
  const id = Number(useParams().id)
  const { data, error, reload } = useLoad(async () => {
    const [booking, refs] = await Promise.all([api.get('booking', id), loadRefs(['customer', 'vehicle', 'trip', 'booking', 'payment', 'feedback'])])
    return { booking, refs }
  }, `booking/${id}`)

  if (error) return <ErrorBox text={error} retry={reload} />
  if (!data) return <Loading />
  const { booking, refs } = data

  const related = (resource: Resource) => {
    const config = configs[resource]
    const rows = refs[resource]?.filter((r) => r.bookingId === id)
    return (
      <section className={`${card} p-5`}>
        <h2 className="font-semibold">{config.title}</h2>
        {!rows ? <p className="mt-2 text-sm text-red-700">Service not available.</p> : rows.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">None yet.</p>
        ) : rows.map((row) => (
          <dl key={row.id} className="mt-3 border-t border-slate-100 pt-3 text-sm">
            {config.fields.filter((f) => !['customerId', 'bookingId'].includes(f.name)).map((f) => (
              <div key={f.name} className="flex justify-between gap-4"><dt className="text-slate-500">{f.label}</dt><dd>{value(f, row, refs)}</dd></div>
            ))}
          </dl>
        ))}
      </section>
    )
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Booking #{id}</h1>
        <Link to="/admin/bookings" className={button}>Back</Link>
      </div>
      <dl className={`${card} mt-4 grid grid-cols-2 gap-4 p-5 text-sm sm:grid-cols-3`}>
        <div><dt className="text-slate-500">Booked on</dt><dd>{String(booking.bookingDate)}</dd></div>
        {configs.booking.fields.map((f) => (
          <div key={f.name}><dt className="text-slate-500">{f.label}</dt><dd>{value(f, booking, refs)}</dd></div>
        ))}
      </dl>
      <div className="mt-4 grid gap-4 md:grid-cols-2">{related('payment')}{related('feedback')}</div>
    </>
  )
}
