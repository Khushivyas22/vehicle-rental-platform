import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import Photo from '../components/Photo'

test('tries your own file, then a credited photo, then a drawing', () => {
  const { container } = render(<Photo id={1} type="Hatchback" name="Swift" />)
  expect(screen.getByRole('img').getAttribute('src')).toBe('/vehicles/1.jpg')
  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByRole('img').getAttribute('src')).toContain('Suzuki%20Swift')
  expect(screen.getByRole('link').textContent).toContain('Photo: Alexander Migl')
  fireEvent.error(screen.getByRole('img'))
  expect(container.querySelector('img')).toBeNull()
  expect(container.querySelector('svg')).not.toBeNull()
})

test('an unknown model is labelled as a sample photo', () => {
  render(<Photo id={9} type="SUV" name="Scorpio" />)
  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByRole('link').textContent).toContain('Sample photo')
})
