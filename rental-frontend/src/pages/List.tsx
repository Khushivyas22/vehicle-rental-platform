import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { api, type Row } from '../api/resources'
import Cards, { cardResources } from '../components/Cards'
import Modal from '../components/Modal'
import Receipt from '../components/Receipt'
import { useToast } from '../components/Toast'
import { downloadCsv } from '../resources/csv'
import { fare } from '../resources/fare'
import Plate from '../components/Plate'
import { button, card, ErrorBox, Loading, primary, value, input } from '../components/ui'
import type { Config } from '../resources/config'
import { loadRefs, message, refLabel, useLoad } from '../resources/useData'

export default function List({ config }: { config: Config }) {
  const { resource, path, fields, serverDate, title, singular } = config
  const { data, error, reload } = useLoad(async () => {
    const [rows, refs] = await Promise.all([api.list(resource), loadRefs([...fields.flatMap((f) => f.ref ?? []), ...(resource === 'booking' || resource === 'payment' ? (['vehicle', 'booking', 'customer'] as const) : [])])])
    return { rows, refs }
  }, resource)
  const [query, setQuery] = useState('')
  const [failed, setFailed] = useState('')
  const [chip, setChip] = useState('ALL')
  const [receipt, setReceipt] = useState<Row>()
  const navigate = useNavigate()
  const toast = useToast()
  const chipField = resource === 'vehicle' ? 'type' : 'status'
  const chips = [...new Set((data?.rows ?? []).map((r) => String(r[chipField] ?? '').toUpperCase()).filter(Boolean))]

  const columns = serverDate ? [...fields, { name: serverDate.name, label: serverDate.label }] : fields
  const text = (row: Row) =>
    columns.map((f) => ('ref' in f && f.ref ? refLabel(data?.refs, f.ref, row[f.name]) : String(row[f.name] ?? ''))).join(' ').toLowerCase()
  const rows = data?.rows.filter((r) => text(r).includes(query.toLowerCase()) && (chip === 'ALL' || String(r[chipField] ?? '').toUpperCase() === chip))
  const exportCsv = () => downloadCsv(`${resource}.csv`, ['id', ...columns.map((f) => f.label)],
    (rows ?? []).map((r) => [r.id, ...columns.map((f) => ('ref' in f && f.ref ? refLabel(data?.refs, f.ref, r[f.name]) : r[f.name]))]))

  async function remove(row: Row) {
    if (!window.confirm(`Delete ${singular} #${row.id}? Records that point to it are not checked and will stay.`)) return
    setFailed('')
    try {
      await api.remove(resource, row.id)
      reload()
      toast('Record deleted.')
    } catch (e) {
      setFailed(message(e))
    }
  }

  const actions = (row: Row) => (
    <div className="flex gap-2">
      {resource === 'booking' && <Link className={button} to={`${path}/${row.id}`}>View</Link>}
      {resource === 'payment' && <button className={button} onClick={() => setReceipt(row)}>Receipt</button>}
      <Link className={button} to={`${path}/${row.id}/edit`}>Edit</Link>
      <button className={`${button} text-red-700`} onClick={() => remove(row)}>Delete</button>
    </div>
  )

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">{title}</h1>
        <div className="flex flex-wrap justify-end gap-2">
          <button className={button} onClick={reload}>Sync</button>
          <button className={button} onClick={exportCsv} disabled={!rows?.length}>Export CSV</button>
          <Link to={`${path}/new`} className={primary}>Add {singular}</Link>
        </div>
      </div>
      <input className={`${input} mt-4 max-w-sm`} type="search" aria-label="Search" placeholder={`Search ${title.toLowerCase()}`} value={query} onChange={(e) => setQuery(e.target.value)} />
      {chips.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {['ALL', ...chips].map((c) => (
            <button key={c} aria-pressed={chip === c} onClick={() => setChip(c)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${chip === c ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-surface text-slate-600'}`}>{c}</button>
          ))}
        </div>
      )}
      {failed && <ErrorBox text={failed} />}
      {error ? <ErrorBox text={error} retry={reload} /> : !rows ? <Loading /> : rows.length === 0 ? (
        <p className={`${card} mt-4 p-8 text-center text-slate-500`}>{query ? 'No matches.' : `No ${title.toLowerCase()} yet.`}</p>
      ) : cardResources.includes(resource) ? (
        <Cards resource={resource} rows={rows} refs={data!.refs} actions={actions} />
      ) : (
        <>
          <div className={`${card} mt-4 hidden overflow-x-auto xl:block`}>
            <table className="w-full text-left text-sm">
              <thead className="text-slate-500">
                <tr><th className="p-3 font-medium">No.</th>{columns.map((f) => <th key={f.name} className="p-3 font-medium">{f.label}</th>)}{resource === 'booking' && <th className="p-3 font-medium">Est. fare</th>}<th className="p-3"><span className="sr-only">Actions</span></th></tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="p-3"><Plate resource={resource} id={row.id} /></td>
                    {columns.map((f) => <td key={f.name} className="p-3">{value(f, row, data!.refs)}</td>)}
                    {resource === 'booking' && <td className="p-3 font-semibold">{fare(row, data!.refs)}</td>}
                    <td className="p-3"><div className="flex justify-end">{actions(row)}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:hidden">
            {rows.map((row) => (
              <li key={row.id} className={`${card} p-4 text-sm`}>
                <div className="mb-3"><Plate resource={resource} id={row.id} /></div>
                <dl className="space-y-1">
                  {columns.map((f) => (
                    <div key={f.name} className="flex justify-between gap-4">
                      <dt className="text-slate-500">{f.label}</dt>
                      <dd className="min-w-0 text-right break-words">{value(f, row, data!.refs)}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3">{actions(row)}</div>
              </li>
            ))}
          </ul>
        </>
      )}
      {receipt && <Receipt payment={receipt} refs={data!.refs} onClose={() => setReceipt(undefined)} />}
      <Outlet context={{ saved: () => { reload(); toast('Saved successfully.'); navigate(path) } }} />
    </>
  )
}
