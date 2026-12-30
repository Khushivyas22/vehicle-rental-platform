import type { Resource, Row } from '../api/resources'

export type Field = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea'
  options?: string[] // fixed list
  suggest?: string[] // free text with suggestions
  ref?: Resource // id of another record
  money?: boolean
}

export type Config = {
  resource: Resource
  path: string
  title: string
  singular: string
  fields: Field[]
  serverDate?: { name: string; label: string } // set by the backend, reset on every save
  label: (row: Row) => string
}

// The backend accepts any text for these. Change the lists here.
export const BOOKING_STATUS = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED']
export const PAYMENT_STATUS = ['PENDING', 'PAID', 'FAILED', 'REFUNDED']
export const VEHICLE_TYPES = ['Hatchback', 'Sedan', 'SUV', 'Luxury', 'EV', 'Van', 'Bus', 'Bike', 'Scooter']
export const RATINGS = ['1', '2', '3', '4', '5']

export const money = (v: unknown) =>
  Number.isFinite(Number(v)) && v !== '' && v != null
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Number(v))
    : String(v ?? '')

const customerId: Field = { name: 'customerId', label: 'Customer', ref: 'customer' }
const vehicleId: Field = { name: 'vehicleId', label: 'Vehicle', ref: 'vehicle' }
const bookingId: Field = { name: 'bookingId', label: 'Booking', ref: 'booking' }

export const configs: Record<Resource, Config> = {
  customer: {
    resource: 'customer', path: '/admin/customers', title: 'Customers', singular: 'customer',
    fields: [{ name: 'name', label: 'Name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'mobile', label: 'Mobile', type: 'tel' }],
    label: (r) => String(r.name),
  },
  vehicle: {
    resource: 'vehicle', path: '/admin/vehicles', title: 'Vehicles', singular: 'vehicle',
    fields: [{ name: 'vehicleName', label: 'Name' }, { name: 'model', label: 'Model' }, { name: 'type', label: 'Type', suggest: VEHICLE_TYPES },
      { name: 'dailyFee', label: 'Daily fee (₹)', type: 'number', money: true }],
    label: (r) => `${r.vehicleName} ${r.model}`,
  },
  driver: {
    resource: 'driver', path: '/admin/drivers', title: 'Drivers', singular: 'driver',
    fields: [{ name: 'name', label: 'Name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'licenseNumber', label: 'Licence number' },
      { name: 'specialization', label: 'Specialisation' }],
    label: (r) => String(r.name),
  },
  booking: {
    resource: 'booking', path: '/admin/bookings', title: 'Bookings', singular: 'booking',
    fields: [customerId, vehicleId, { name: 'durationDays', label: 'Days', type: 'number' }, { name: 'status', label: 'Status', options: BOOKING_STATUS }],
    serverDate: { name: 'bookingDate', label: 'Booked on' },
    label: (r) => `#${r.id} (${r.bookingDate}, ${r.durationDays} days)`,
  },
  payment: {
    resource: 'payment', path: '/admin/payments', title: 'Payments', singular: 'payment',
    fields: [customerId, bookingId, { name: 'amount', label: 'Amount (₹)', type: 'number', money: true }, { name: 'status', label: 'Status', options: PAYMENT_STATUS }],
    serverDate: { name: 'paymentDate', label: 'Paid on' },
    label: (r) => `#${r.id}`,
  },
  trip: {
    resource: 'trip', path: '/admin/trips', title: 'Trips', singular: 'trip',
    fields: [{ name: 'title', label: 'Title' }, { name: 'routeDetails', label: 'Route', type: 'textarea' }, vehicleId,
      { name: 'driverId', label: 'Driver', ref: 'driver' }, { name: 'dueDate', label: 'Due date', type: 'date' }],
    label: (r) => String(r.title),
  },
  feedback: {
    resource: 'feedback', path: '/admin/feedback', title: 'Feedback', singular: 'feedback',
    fields: [customerId, { name: 'tripId', label: 'Trip', ref: 'trip' }, bookingId, { name: 'ratingScore', label: 'Rating (1 to 5)', options: RATINGS },
      { name: 'comments', label: 'Comments', type: 'textarea' }],
    serverDate: { name: 'feedbackDate', label: 'Date' },
    label: (r) => `#${r.id}`,
  },
}
