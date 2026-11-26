import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('RF01 - estado inicial', () => {
  it('T01: exibe a identificação do catálogo e o botão Buscar Livros', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: /biblioteca de harry potter/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: 'Buscar Livros' }),
    ).toBeInTheDocument()
  })
})
