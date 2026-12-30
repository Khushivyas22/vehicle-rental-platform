import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import Icon from '../components/Icon'

const input = 'mt-1 w-full rounded-lg border border-slate-300 bg-surface px-3 py-2 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200'

export default function Login() {
  const { user, login } = useAuth()
  const from = useLocation().state?.from ?? '/admin'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to={from} replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(email.trim(), password)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed.')
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="flex flex-col justify-between gap-6 bg-road-900 p-8 text-white lg:p-14">
        <p className="font-display text-xl font-semibold"><Link to="/">DriveDeck</Link></p>
        <div>
          <h2 className="max-w-md text-3xl leading-tight font-semibold lg:text-5xl">Every vehicle, booking and trip in one place.</h2>
          <div className="mt-8 hidden items-center gap-4 text-plate lg:flex">
            <Icon name="/vehicles" className="h-14 w-14" />
            <div className="flex-1 border-t-4 border-dashed border-plate" />
          </div>
        </div>
        <p className="hidden text-sm text-slate-400 lg:block">Vehicle rental and trip management</p>
      </section>
      <div className="flex items-center justify-center p-4 py-10">
      <form onSubmit={submit} noValidate className="w-full max-w-sm rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8">
        <h1 className="text-3xl font-semibold">Staff sign in</h1>
        <label className="mt-6 block text-sm font-medium">
          Email
          <input className={input} type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Password
          <input className={input} type="password" autoComplete="off" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="mt-6 w-full rounded-lg bg-indigo-600 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60">
          Sign in
        </button>
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
          Demo login only, not real security. Use any email and a made-up password of 4+ characters.
        </p>
      </form>
      </div>
    </main>
  )
}
