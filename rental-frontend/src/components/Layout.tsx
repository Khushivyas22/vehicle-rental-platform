import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { configs } from '../resources/config'
import { loadRefs, useLoad } from '../resources/useData'
import { useAuth } from '../auth/AuthContext'
import { isMock } from '../api/resources'
import { sections } from '../sections'
import Icon from './Icon'

export default function Layout() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') ?? 'dark' } catch { return 'dark' }
  })
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem('theme', next) } catch { /* storage may be blocked */ }
    setTheme(next)
  }
  const all = Object.values(configs)
  const { data } = useLoad(() => loadRefs(all.map((c) => c.resource)), useLocation().pathname)
  const up = data && all.filter((c) => data[c.resource]).length

  return (
    <div data-theme={theme} className="min-h-screen bg-slate-50 text-slate-900 md:flex">
      <header className="flex items-center justify-between bg-road-900 p-3 text-white md:hidden">
        <span className="font-display text-lg font-semibold">DriveDeck</span>
        <button aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="rounded-lg border border-white/30 px-3 py-1.5 text-sm">
          Menu
        </button>
      </header>
      <aside id="menu" className={`${open ? 'block' : 'hidden'} bg-road-900 p-3 text-white md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col`}>
        <div className="hidden px-3 pt-3 pb-5 md:block">
          <p className="font-display text-2xl font-semibold">DriveDeck</p>
          <div className="mt-3 border-t-2 border-dashed border-plate" />
        </div>
        <nav className="flex flex-col gap-1 overflow-y-auto">
          {sections.map((s) => (
            <NavLink key={s.path} to={s.path} end={s.path === '/admin'} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${isActive ? 'bg-plate font-semibold text-road-950' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}>
              <Icon name={s.path} />
              {s.label}
              <span className="ml-auto text-xs opacity-80">{data?.[all.find((c) => c.path === s.path)?.resource ?? 'customer'] && s.path !== '/admin' ? data[all.find((c) => c.path === s.path)!.resource]!.length : ''}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-4 border-t border-white/15 pt-3 md:mt-auto">
          <p className="truncate px-3 text-xs text-slate-400">{user?.email}</p>
          <Link to="/" className="mt-2 block rounded-lg px-3 py-2 text-sm text-white/75 hover:bg-white/10">View website</Link>
          <button onClick={toggle} className="w-full rounded-lg px-3 py-2 text-left text-sm text-white/75 hover:bg-white/10">
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
          <button onClick={logout} className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm text-white/75 hover:bg-white/10">
            Sign out
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        {isMock && <p className="mb-4 rounded-lg bg-amber-100 p-2 text-sm text-amber-900">Mock data: changes are lost on reload.</p>}
        <p className="mb-3 text-right text-xs font-semibold text-slate-500">
          <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${up === all.length ? 'bg-green-500' : 'bg-amber-500'}`} />
          {isMock ? 'Sample data' : up === undefined ? 'Checking services' : `${up} of ${all.length} services live`}
        </p>
        <Outlet />
      </main>
    </div>
  )
}
