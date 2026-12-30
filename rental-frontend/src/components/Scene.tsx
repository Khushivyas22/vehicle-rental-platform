// Hero art: city skyline, moving road and a car.
import Car from './Car'

const towers = [[0, 90], [44, 140], [92, 70], [138, 170], [196, 110], [244, 150], [304, 80], [350, 125], [404, 60], [448, 155], [508, 95], [556, 130]]

export default function Scene() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#1d2547] via-[#4a2b55] to-[#e8690f]" aria-hidden="true">
      <svg viewBox="0 0 600 260" className="block w-full">
        <circle cx="470" cy="130" r="46" fill="#ffd089" opacity="0.85" />
        {towers.map(([x, h]) => (
          <g key={x}>
            <rect x={x} y={220 - h} width="40" height={h} fill="#0d1224" />
            {Array.from({ length: Math.floor(h / 26) }, (_, i) => <rect key={i} x={x + 8 + (i % 2) * 14} y={232 - h + i * 24} width="8" height="6" fill="#ffd27a" opacity="0.7" />)}
          </g>
        ))}
        <rect y="218" width="600" height="42" fill="#10131c" />
        <path className="lane" d="M0 244h600" stroke="#ffc857" strokeWidth="4" strokeDasharray="30 22" />
      </svg>
      <div className="absolute inset-x-[10%] bottom-[5%]"><Car type="suv" className="drive h-auto w-full" /></div>
    </div>
  )
}
