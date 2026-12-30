const paths: Record<string, string> = {
  '/': 'M3 13h8V3H3zm10 8h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z',
  '/customers': 'M16 20v-1.5a3.5 3.5 0 0 0-3.500-3.500h-6A3.500 3.500 0 0 0 3 18.500V20M9.500 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M21 20v-1.500a3.500 3.500 0 0 0-2.500-3.350M16 4.150a3.500 3.500 0 0 1 0 6.700',
  '/vehicles': 'M4 16v3h3v-3m10 0v3h3v-3M3 16v-4l2.500-6h13l2.500 6v4zM3 12h18M7 14h.01M17 14h.01',
  '/drivers': 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4M3.500 11H10m4 0h6.500M12 14v7',
  '/bookings': 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5M9 15l2 2 4-4',
  '/payments': 'M3 6h18v12H3zM3 10h18M7 15h3',
  '/trips': 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4M8 17h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8',
  '/feedback': 'M12 3l2.800 5.700 6.200.900-4.500 4.400 1.100 6.200L12 17.300l-5.600 2.900 1.100-6.200L3 9.600l6.200-.900z',
}

export default function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
      <path d={paths[name.replace('/admin/', '/').replace(/^\/admin$/, '/')]} />
    </svg>
  )
}
