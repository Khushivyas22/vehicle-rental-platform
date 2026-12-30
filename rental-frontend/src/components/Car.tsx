// Original drawings, one shape per vehicle type. Not photos of the actual vehicles.
import { useId } from 'react'

const shapes = {
  hatchback: { body: 'M16 80V64q1-9 14-12l20-3 24-22q6-5 16-5h52q10 0 15 8l13 21q19 4 23 13 3 6 2 17z', glass: 'M58 48l21-19q4-3 10-3h20v22zm56-22h27q7 0 11 6l10 16h-48z' },
  sedan: { body: 'M8 80V66q2-10 20-13l27-4 30-21q7-5 18-5h34q11 0 20 8l20 18q25 4 32 13 4 6 2 18z', glass: 'M66 48l25-18q4-3 10-3h15v21zm55-21h13q8 0 14 6l15 15h-42z' },
  suv: { body: 'M14 80V56q1-8 16-10l16-25q4-7 14-7h82q12 0 15 10l9 25q22 4 25 14 2 7 1 17z', glass: 'M42 45l15-22q2-3 7-3h39v25zm66-25h33q6 0 8 6l7 19h-48z' },
  van: { body: 'M10 80V50q2-9 9-19 8-15 24-16h132q17 0 17 17v48z', glass: 'M25 43q9-21 22-22h23v22zm51-22h40v22H76zm46 0h50q4 0 4 4v18h-54z' },
  bus: { body: 'M8 80V18q0-10 11-10h164q10 0 10 10v62z', glass: 'M18 19h29v24H18zm35 0h29v24H53zm35 0h29v24H88zm35 0h29v24h-29zm35 0h24v24h-24z' },
}
const paints = { hatchback: ['#ff6b81', '#b4233d'], sedan: ['#5aa9ff', '#1b4f9c'], suv: ['#ff9d45', '#c2410c'], van: ['#a78bfa', '#5b3fb0'], bus: ['#fbbf24', '#b45309'] }

export default function Car({ type, className = 'h-28 w-full' }: { type: unknown; className?: string }) {
  const id = useId()
  const t = String(type ?? '').toLowerCase()
  if (t.includes('bike') || t.includes('scooter')) return <TwoWheeler scooter={t.includes('scooter')} className={className} />
  const kind = (Object.keys(shapes) as (keyof typeof shapes)[]).find((k) => t.includes(k)) ?? 'sedan'
  const { body, glass } = shapes[kind]
  return (
    <svg viewBox="0 0 200 104" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={paints[kind][0]} /><stop offset="1" stopColor={paints[kind][1]} />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8f6ff" /><stop offset="1" stopColor="#5d7f9e" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="96" rx="96" ry="5" fill="#000" opacity="0.22" />
      <path d={body} fill={`url(#${id}p)`} />
      <path d={glass} fill={`url(#${id}g)`} />
      <path d="M22 62h156" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 72h180v8H12z" fill="#111827" opacity="0.55" />
      <path d="M94 62h12M128 62h12" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M186 62q8 1 9 7h-10z" fill="#fff3b0" />
      <path d="M9 64h7v7H9z" fill="#ff3b30" />
      {[50, 152].map((x) => (
        <g key={x}>
          <circle cx={x} cy="81" r="18" fill="#0b0f17" />
          <circle cx={x} cy="81" r="11" fill="#d7dee8" />
          {[0, 60, 120].map((a) => <path key={a} d={`M${x - 10} 81h20`} stroke="#6b7788" strokeWidth="2.5" transform={`rotate(${a} ${x} 81)`} />)}
          <circle cx={x} cy="81" r="3.5" fill="#0b0f17" />
        </g>
      ))}
    </svg>
  )
}

function TwoWheeler({ scooter, className }: { scooter: boolean; className: string }) {
  return (
    <svg viewBox="0 0 200 104" className={className} aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="100" cy="97" rx="80" ry="4" fill="#000" opacity="0.2" />
      {[55, 148].map((x) => <g key={x}><circle cx={x} cy="75" r="19" stroke="#0b0f17" strokeWidth="9" /><circle cx={x} cy="75" r="5" fill="#94a3b8" /></g>)}
      {scooter ? (
        <path d="M55 74q2-30 34-28l8 28h30l12-52h14M139 22l9 52" stroke="#10a37f" strokeWidth="11" />
      ) : (
        <path d="M55 74l30-28h42l21 28M85 46l18 28h20l20-44-10-8M66 42h28" stroke="#e8590c" strokeWidth="10" />
      )}
    </svg>
  )
}
