import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import { request } from '../api/client'
import App from '../App'
import { AuthProvider } from '../auth/AuthContext'

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )

async function signIn(email: string, password: string) {
  await userEvent.type(screen.getByLabelText('Email'), email)
  await userEvent.type(screen.getByLabelText('Password'), password)
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
}

test('signed-out user is sent to login, then back to the requested page', async () => {
  open('/admin/bookings')
  await signIn('staff@example.com', 'demo1234')
  expect(await screen.findByRole('heading', { name: 'Bookings' })).toBeInTheDocument()
})

test('invalid email and short password show errors', async () => {
  open('/login')
  await signIn('wrong', 'demo1234')
  expect(screen.getByRole('alert')).toHaveTextContent('valid email')
  await userEvent.clear(screen.getByLabelText('Email'))
  await userEvent.clear(screen.getByLabelText('Password'))
  await signIn('staff@example.com', '12')
  expect(screen.getByRole('alert')).toHaveTextContent('at least 4')
})

test('password is not stored and sign out returns to login', async () => {
  open('/login')
  await signIn('staff@example.com', 'demo1234')
  expect(JSON.stringify(sessionStorage)).not.toContain('demo1234')
  await userEvent.click(await screen.findByRole('button', { name: 'Sign out' }))
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
  expect(sessionStorage.getItem('demo-user')).toBeNull()
})

test('API client handles empty bodies and errors', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(new Response(null, { status: 204 })).mockResolvedValueOnce(new Response('', { status: 404 })))
  await expect(request('/customer/1')).resolves.toBeUndefined()
  await expect(request('/customer/1')).rejects.toMatchObject({ status: 404 })
  vi.unstubAllGlobals()
})
