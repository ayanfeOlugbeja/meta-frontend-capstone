import React from 'react'
import { render, screen } from '@testing-library/react'

import { BrowserRouter } from 'react-router-dom'
import Hero from './Hero'

test('renders Hero component without errors', () => {
  render(
    <BrowserRouter>
      <Hero />
    </BrowserRouter>
  )

  expect(screen.getByText('Little Lemon')).toBeInTheDocument()
  expect(screen.getByText('Chicago')).toBeInTheDocument()
  expect(
    screen.getByText(
      'Located in vibrant Chicago, Little Lemon blends contemporary style with warm, familiar comfort. Our carefully crafted menu showcases flavorful bruschettas, juicy burgers, and crisp Greek salads—each dish celebrating our passion for culinary excellence.'
    )
  ).toBeInTheDocument()
  expect(screen.getByText('Reserve a table')).toBeInTheDocument()
  expect(screen.getByAltText('Restarurant food')).toBeInTheDocument()
})
