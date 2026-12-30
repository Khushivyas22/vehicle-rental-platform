// All backend CRUD calls. Set VITE mode "mock" (npm run dev:mock) to use in-browser sample data.
import { request } from './client'
import { mockApi } from './mock/store'

export type Row = { id: number; [key: string]: unknown }
export type Resource = 'customer' | 'vehicle' | 'driver' | 'booking' | 'payment' | 'trip' | 'feedback'

// These four services read @RequestParam on create; the others read a JSON body.
const paramCreate: Resource[] = ['booking', 'payment', 'trip', 'feedback']

const json = (method: string, body: object): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

const httpApi = {
  list: (r: Resource) => request<Row[]>(`/${r}`),
  get: (r: Resource, id: number) => request<Row>(`/${r}/${id}`),
  create: (r: Resource, data: Record<string, unknown>) =>
    request<Row>(
      `/${r}`,
      paramCreate.includes(r)
        ? { method: 'POST', body: new URLSearchParams(Object.entries(data).map(([k, v]) => [k, String(v)])) }
        : json('POST', data),
    ),
  async update(r: Resource, id: number, data: Record<string, unknown>) {
    const row = await request<Row | undefined>(`/${r}/${id}`, json('PUT', data))
    // booking-service answers 200 with an empty body when the id does not exist.
    if (!row) throw new Error('Record not found. Nothing was saved.')
    return row
  },
  remove: (r: Resource, id: number) => request<void>(`/${r}/${id}`, { method: 'DELETE' }),
}

export const isMock = import.meta.env.MODE === 'mock'
export const api: typeof httpApi = isMock ? mockApi : httpApi
