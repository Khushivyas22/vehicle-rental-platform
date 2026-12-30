import { useState, type ReactNode } from 'react'
import Car from './Car'

// Freely licensed photos from Wikimedia Commons. The licences require the author credit shown on each photo.
type Shot = { file: string; by: string; licence: string }
const shots: Record<string, Shot> = {
  swift: { file: 'Suzuki Swift (2024) hybrid DSC 7922.jpg', by: 'Alexander Migl', licence: 'CC BY-SA 4.0' },
  innova: { file: 'Toyota Innova Crysta.jpg', by: 'Abhishekptlbbk', licence: 'CC BY-SA 4.0' },
  city: { file: '0 Honda City (7th generation) sedan.jpg', by: 'Benespit', licence: 'CC BY-SA 4.0' },
  traveller: { file: 'Force Traveller, Leh-Manali Highway.jpg', by: '© Yann Forget / Wikimedia Commons', licence: 'CC BY-SA 3.0' },
  i20: { file: 'Hyundai i20 (BC3) 1X7A6488.jpg', by: 'Alexander Migl', licence: 'CC BY-SA 4.0' },
  activa: { file: 'Honda Activa red.jpg', by: 'Indian Cars Bikes', licence: 'CC BY 2.0' },
  enfield: { file: 'Royal Enfield Classic 350 (2017 Model Year).jpg', by: 'Samihasib', licence: 'CC BY-SA 4.0' },
}
const names: [RegExp, string][] = [
  [/\bswift\b/i, 'swift'], [/\binnova\b/i, 'innova'], [/\bcity\b/i, 'city'], [/\btraveller\b/i, 'traveller'],
  [/\bi20\b/i, 'i20'], [/\bactiva\b/i, 'activa'], [/\b(enfield|bullet|classic 350)\b/i, 'enfield'],
]
const samples: Record<string, string> = { hatchback: 'swift', suv: 'innova', sedan: 'city', van: 'traveller', bike: 'enfield', scooter: 'activa' }

type Props = { id: number; type: unknown; name?: unknown; className?: string; fallback?: ReactNode }

/** Order: your own public/vehicles/<id>.jpg, a photo of the named model, a sample photo of the type, then a drawing. */
export default function Photo(props: Props) {
  return <Shots key={`${props.id}|${props.name}|${props.type}`} {...props} />
}

function Shots({ id, type, name, className = 'h-40', fallback }: Props) {
  const [step, setStep] = useState(0)
  const match = names.find(([re]) => re.test(String(name ?? '')))?.[1]
  const key = match ?? samples[String(type).toLowerCase()]
  const shot = key ? shots[key] : undefined
  const sources = [`/vehicles/${id}.jpg`]
  if (shot) sources.push(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(shot.file)}?width=960`)
  if (step >= sources.length) return <>{fallback ?? <Car type={type} />}</>

  return (
    <figure className="relative">
      <img src={sources[step]} alt={String(name ?? '')} loading="lazy" onError={() => setStep(step + 1)} className={`w-full rounded-lg bg-slate-200 object-cover ${className}`} />
      {step === 1 && shot && (
        <figcaption className="absolute right-1 bottom-1 max-w-[95%] truncate rounded bg-black/65 px-1.5 py-0.5 text-[10px] text-white">
          <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(shot.file.replace(/ /g, '_'))}`} target="_blank" rel="noreferrer">
            {match ? 'Photo' : 'Sample photo'}: {shot.by}, {shot.licence}
          </a>
        </figcaption>
      )}
    </figure>
  )
}
