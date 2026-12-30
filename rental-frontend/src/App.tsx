import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import BookingDetail from './pages/BookingDetail'
import Dashboard from './pages/Dashboard'
import Edit from './pages/Edit'
import List from './pages/List'
import Storefront from './pages/Storefront'
import { configs } from './resources/config'

function RequireAuth() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const { search } = useLocation()
  return user ? <Layout /> : <Navigate to="/login" replace state={{ from: pathname + search }} />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Storefront />} />
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAuth />}>
        <Route path="/admin" element={<Dashboard />} />
        {Object.values(configs).map((c) => (
          <Route key={c.resource} path={c.path} element={<List key={c.resource} config={c} />}>
            <Route path="new" element={<Edit key={c.resource} config={c} />} />
            <Route path=":id/edit" element={<Edit key={c.resource} config={c} />} />
          </Route>
        ))}
        <Route path="/admin/bookings/:id" element={<BookingDetail />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  )
}
