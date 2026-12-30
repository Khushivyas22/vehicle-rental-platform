import type { Row } from '../api/resources'
import { money } from '../resources/config'
import { refLabel, type Refs } from '../resources/useData'
import Modal from './Modal'
import { primary } from './ui'

export default function Receipt({ payment, refs, onClose }: { payment: Row; refs: Refs; onClose: () => void }) {
  const lines = [
    ['Payment', `#${payment.id}`], ['Date', payment.paymentDate], ['Customer', refLabel(refs, 'customer', payment.customerId)],
    ['Booking', `#${payment.bookingId}`], ['Status', payment.status], ['Amount', money(payment.amount)],
  ]
  return (
    <Modal title="Payment receipt" onClose={onClose}>
      <div className="printable mt-4">
        <p className="text-lg font-semibold">DriveDeck receipt</p>
        <dl className="mt-3 divide-y divide-slate-200 text-sm">
          {lines.map(([k, v]) => <div key={String(k)} className="flex justify-between py-2"><dt>{String(k)}</dt><dd className="font-semibold">{String(v)}</dd></div>)}
        </dl>
      </div>
      <button className={`${primary} mt-4`} onClick={() => window.print()}>Print</button>
    </Modal>
  )
}
