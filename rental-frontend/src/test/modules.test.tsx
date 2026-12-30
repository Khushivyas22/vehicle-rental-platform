import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { api } from '../api/resources'
import App from '../App'
import { AuthProvider } from '../auth/AuthContext'

const calls: { url: string; method: string; body: string }[] = []
let reply: (url: string, method: string) => Response

beforeEach(() => {
  calls.length = 0
  sessionStorage.setItem('demo-user', JSON.stringify({ email: 'staff@example.com' }))
  vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
    const method = init?.method ?? 'GET'
    calls.push({ url, method, body: String(init?.body ?? '') })
    return reply(url, method)
  })
})
afterEach(() => vi.unstubAllGlobals())

const ok = (data: unknown) => new Response(JSON.stringify(data))
const open = (path: string) => render(<MemoryRouter initialEntries={[path]}><AuthProvider><App /></AuthProvider></MemoryRouter>)

test('create sends params for booking-style services and JSON for the others', async () => {
  reply = () => ok({ id: 9 })
  for (const r of ['booking', 'payment', 'trip', 'feedback'] as const) await api.create(r, { a: 1, b: 'x y' })
  expect(calls.every((c) => c.body === 'a=1&b=x+y')).toBe(true)
  calls.length = 0
  for (const r of ['customer', 'vehicle', 'driver'] as const) await api.create(r, { a: 1 })
  expect(calls.every((c) => c.body === '{"a":1}')).toBe(true)
})

test('empty PUT response is an error', async () => {
  reply = () => new Response('')
  await expect(api.update('booking', 99, {})).rejects.toThrow('not found')
})

test.each(['customers', 'vehicles', 'drivers', 'bookings', 'payments', 'trips', 'feedback'])('%s: list and add form render', async (path) => {
  reply = () => ok([])
  const view = open(`/admin/${path}`)
  expect(await screen.findByText(/yet\./)).toBeInTheDocument()
  view.unmount()
  open(`/admin/${path}/new`)
  expect(await screen.findByRole('button', { name: 'Save' })).toBeInTheDocument()
})

test('service down shows an error', async () => {
  reply = () => new Response('', { status: 500 })
  open('/admin/customers')
  expect(await screen.findByRole('alert')).toHaveTextContent('not available')
})

test('add customer validates, then posts', async () => {
  reply = (_, method) => (method === 'POST' ? ok({ id: 1 }) : ok([]))
  open('/admin/customers/new')
  await userEvent.click(await screen.findByRole('button', { name: 'Save' }))
  expect(screen.getByRole('alert')).toHaveTextContent('Name is required')
  await userEvent.type(screen.getByLabelText('Name'), 'Test Person')
  await userEvent.type(screen.getByLabelText('Email'), 't@example.com')
  await userEvent.type(screen.getByLabelText('Mobile'), '9000000000')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  await waitFor(() => expect(calls.find((c) => c.method === 'POST')?.url).toBe('/api/customer'))
})

test('delete asks first', async () => {
  reply = () => ok([{ id: 1, name: 'A', email: 'a@example.com', mobile: '1' }])
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false)
  open('/admin/customers')
  await userEvent.click((await screen.findAllByRole('button', { name: 'Delete' }))[0])
  expect(confirm).toHaveBeenCalled()
  expect(calls.some((c) => c.method === 'DELETE')).toBe(false)
  confirm.mockRestore()
})
