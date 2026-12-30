import type { Row } from '../api/resources'
import { money } from './config'
import type { Refs } from './useData'

/** Days x daily fee. An estimate only: the backend does not calculate fares. */
export function fareNumber(booking: Row, refs: Refs) {
  const fee = Number(refs.vehicle?.find((v) => v.id === Number(booking.vehicleId))?.dailyFee)
  const total = fee * Number(booking.durationDays)
  return Number.isFinite(total) && total > 0 ? total : undefined
}

export const fare = (booking: Row, refs: Refs) => {
  const total = fareNumber(booking, refs)
  return total === undefined ? '—' : money(total)
}
