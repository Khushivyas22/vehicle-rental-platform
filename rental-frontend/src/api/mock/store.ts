// Sample data kept in memory. It resets on page reload. All names are made up.
import type { Resource, Row } from '../resources'

const seed: Record<Resource, Row[]> = {
  customer: [
    { id: 1, name: 'Asha Rao', email: 'asha@example.com', mobile: '9000000001' },
    { id: 2, name: 'Vikram Shah', email: 'vikram@example.com', mobile: '9000000002' },
  ],
  vehicle: [
    { id: 1, vehicleName: 'Swift', model: '2024', type: 'Hatchback', dailyFee: '1500' },
    { id: 2, vehicleName: 'Innova', model: '2023', type: 'SUV', dailyFee: '3200' },
    { id: 3, vehicleName: 'City', model: '2025', type: 'Sedan', dailyFee: '2400' },
    { id: 4, vehicleName: 'Traveller', model: '2022', type: 'Van', dailyFee: '4500' },
    { id: 5, vehicleName: 'Royal Enfield Classic 350', model: '2024', type: 'Bike', dailyFee: '900' },
    { id: 6, vehicleName: 'Honda Activa', model: '2025', type: 'Scooter', dailyFee: '500' },
  ],
  driver: [{ id: 1, name: 'Ramesh Kumar', email: 'ramesh@example.com', licenseNumber: 'DEMO-001', specialization: 'Long distance' }],
  booking: [
    { id: 1, customerId: 1, vehicleId: 1, bookingDate: '2026-12-20', durationDays: 3, status: 'CONFIRMED' },
    { id: 2, customerId: 2, vehicleId: 2, bookingDate: '2026-12-22', durationDays: 5, status: 'PENDING' },
    { id: 3, customerId: 1, vehicleId: 2, bookingDate: '2026-12-23', durationDays: 2, status: 'CONFIRMED' },
    { id: 4, customerId: 2, vehicleId: 3, bookingDate: '2026-12-23', durationDays: 1, status: 'COMPLETED' },
  ],
  payment: [
    { id: 1, customerId: 1, bookingId: 1, amount: '4500', paymentDate: '2026-12-20', status: 'PAID' },
    { id: 2, customerId: 1, bookingId: 3, amount: '6400', paymentDate: '2026-12-23', status: 'PAID' },
    { id: 3, customerId: 2, bookingId: 4, amount: '2400', paymentDate: '2026-12-24', status: 'PAID' },
  ],
  trip: [{ id: 1, title: 'Airport drop', routeDetails: 'City to airport', vehicleId: 1, driverId: 1, dueDate: '2026-12-28' }],
  feedback: [{ id: 1, customerId: 1, tripId: 1, bookingId: 1, ratingScore: '5', comments: 'Smooth ride', feedbackDate: '2026-12-21' }],
}

const data = structuredClone(seed)
const dateField: Partial<Record<Resource, string>> = { booking: 'bookingDate', payment: 'paymentDate', feedback: 'feedbackDate' }
const today = () => new Date().toLocaleDateString('en-CA')
const stamp = (r: Resource) => (dateField[r] ? { [dateField[r]!]: today() } : {})

function find(r: Resource, id: number) {
  const row = data[r].find((x) => x.id === id)
  if (!row) throw new Error('Record not found.')
  return row
}

export const mockApi = {
  list: async (r: Resource) => structuredClone(data[r]),
  get: async (r: Resource, id: number) => structuredClone(find(r, id)),
  create: async (r: Resource, body: Record<string, unknown>) => {
    const row: Row = { ...body, ...stamp(r), id: Math.max(0, ...data[r].map((x) => x.id)) + 1 }
    data[r].push(row)
    return structuredClone(row)
  },
  update: async (r: Resource, id: number, body: Record<string, unknown>) =>
    structuredClone(Object.assign(find(r, id), body, stamp(r), { id })),
  remove: async (r: Resource, id: number) => {
    find(r, id)
    data[r] = data[r].filter((x) => x.id !== id)
  },
}
