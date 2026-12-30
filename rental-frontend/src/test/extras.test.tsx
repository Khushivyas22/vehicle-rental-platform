import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import App from '../App'
import { AuthProvider } from '../auth/AuthContext'
import { toCsv } from '../resources/csv'

test('public page never requests customer data or shows licence numbers', async () => {
  const urls: string[] = []
  vi.stubGlobal('fetch', async (url: string) => {
    urls.push(url)
    return new Response(JSON.stringify(url.endsWith('driver') ? [{ id: 1, name: 'Ravi', specialization: 'Car', licenseNumber: 'SECRET-1' }] : []))
  })
  render(<MemoryRouter><AuthProvider><App /></AuthProvider></MemoryRouter>)
  expect(await screen.findByText('Ravi')).toBeInTheDocument()
  expect(screen.queryByText(/SECRET-1/)).toBeNull()
  expect(urls.some((u) => u.includes('customer'))).toBe(false)
  vi.unstubAllGlobals()
})

test('CSV export defuses formulas and escapes quotes', () => {
  expect(toCsv([['=1+1', 'a"b']])).toBe(`"'=1+1","a""b"`)
})
