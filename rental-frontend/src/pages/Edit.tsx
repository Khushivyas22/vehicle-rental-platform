import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useOutletContext, useParams, useSearchParams } from 'react-router-dom'
import Modal from '../components/Modal'
import { fareNumber } from '../resources/fare'
import { api, type Row } from '../api/resources'
import { button, ErrorBox, input, Loading, primary } from '../components/ui'
import { configs, type Config, type Field } from '../resources/config'
import { loadRefs, message, useLoad, type Refs } from '../resources/useData'

export default function Edit({ config }: { config: Config }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, error, reload } = useLoad(async () => {
    const [row, refs] = await Promise.all([
      id ? api.get(config.resource, Number(id)) : Promise.resolve(undefined),
      loadRefs([...config.fields.flatMap((f) => f.ref ?? []), ...(config.resource === 'payment' ? (['vehicle'] as const) : [])]),
    ])
    return { row, refs }
  }, `${config.resource}/${id ?? 'new'}`)

  return (
    <Modal title={id ? `Edit ${config.singular} #${id}` : `Add ${config.singular}`} onClose={() => navigate(config.path)}>
      {error ? <ErrorBox text={error} retry={reload} /> : !data ? <Loading /> : <Form config={config} row={data.row} refs={data.refs} />}
    </Modal>
  )
}

function Form({ config, row, refs }: { config: Config; row?: Row; refs: Refs }) {
  const { saved } = useOutletContext<{ saved: () => void }>()
  const [query] = useSearchParams()
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(config.fields.map((f) => [f.name, String(row?.[f.name] ?? query.get(f.name) ?? '')])))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    const blank = config.fields.find((f) => !values[f.name].trim())
    if (blank) return setError(`${blank.label} is required.`)
    const bad = config.fields.find((f) => f.type === 'number' && !(Number(values[f.name]) > 0))
    if (bad) return setError(`${bad.label} must be more than 0.`)
    if (values.durationDays && !Number.isInteger(Number(values.durationDays))) return setError('Days must be a whole number.')
    if (config.fields.some((f) => f.type === 'email' && !/^\S+@\S+\.\S+$/.test(values[f.name]))) return setError('Enter a valid email address.')

    // Ids and day counts are integers in the backend; other values are strings.
    const body = Object.fromEntries(config.fields.map((f) =>
      [f.name, f.ref || f.name === 'durationDays' ? Number(values[f.name]) : values[f.name].trim()]))
    setBusy(true)
    try {
      // PUT replaces the whole record, so start from the loaded row.
      if (row) await api.update(config.resource, row.id, { ...row, ...body })
      else await api.create(config.resource, body)
      saved()
    } catch (err) {
      const notFound = (err as { status?: number }).status === 404
      setError(notFound ? 'A linked record was not found, or its service is not running. Nothing was saved.' : message(err))
      setBusy(false)
    }
  }

  function control(f: Field) {
    const props = {
      id: f.name, name: f.name, className: input, value: values[f.name],
      onChange: (e: { target: { value: string } }) => {
        const next = { ...values, [f.name]: e.target.value }
        // Picking a booking for a payment fills in its customer and estimated amount.
        const booking = config.resource === 'payment' && f.name === 'bookingId' && refs.booking?.find((b) => b.id === Number(e.target.value))
        if (booking) {
          next.customerId = String(booking.customerId)
          next.amount = String(fareNumber(booking, refs) ?? next.amount)
        }
        setValues(next)
      },
    }
    if (f.ref || f.options) {
      const options = f.ref
        ? (refs[f.ref] ?? []).map((r) => [String(r.id), configs[f.ref!].label(r)])
        : f.options!.map((o) => [o, o])
      // Keep a stored value that is not in the list, so editing does not silently change it.
      if (values[f.name] && !options.some(([v]) => v === values[f.name])) options.push([values[f.name], values[f.name]])
      return (
        <>
          <select {...props}>
            <option value="">Select…</option>
            {options.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
          </select>
          {f.ref && !refs[f.ref] && <span className="text-xs text-red-700">Could not load this list.</span>}
        </>
      )
    }
    if (f.type === 'textarea') return <textarea {...props} rows={3} />
    return (
      <>
        <input {...props} type={f.type ?? 'text'} min={f.type === 'number' ? 0 : undefined} step={f.money ? 'any' : undefined} list={f.suggest && `${f.name}-list`} />
        {f.suggest && <datalist id={`${f.name}-list`}>{f.suggest.map((s) => <option key={s} value={s} />)}</datalist>}
      </>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="mt-4 space-y-4">
      {config.fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="text-sm font-medium">{f.label}</label>
          {control(f)}
        </div>
      ))}
      {row && config.serverDate && <p className="text-xs text-amber-800">Saving resets "{config.serverDate.label}" to today (backend behaviour).</p>}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="flex gap-3">
        <button className={primary} disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        <Link to={config.path} className={button}>Cancel</Link>
      </div>
    </form>
  )
}
