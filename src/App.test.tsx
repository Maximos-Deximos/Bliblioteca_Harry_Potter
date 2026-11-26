import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { BOOKS_ENDPOINT } from './services/potterApi'
import { createBook } from './test/fixtures'
import type { Book } from './types/book'

afterEach(() => {
  vi.unstubAllGlobals()
})

function mockBooksResponse(books: Book[]) {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => books,
  })

  vi.stubGlobal('fetch', fetchMock)

  return fetchMock
}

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

describe('RF02 - buscar livros', () => {
  it('T02: consulta a API e exibe a lista ao clicar no botão', async () => {
    const user = userEvent.setup()
    const books = [
      createBook(),
      createBook({
        number: 2,
        title: 'Harry Potter e a Câmara Secreta',
        index: 1,
      }),
    ]
    const fetchMock = mockBooksResponse(books)

    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Buscar Livros' }))

    expect(fetchMock).toHaveBeenCalledWith(BOOKS_ENDPOINT)
    expect(
      await screen.findByText('Harry Potter e a Pedra Filosofal'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Harry Potter e a Câmara Secreta'),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('T09: permite buscar novamente sem quebrar a interface', async () => {
    const user = userEvent.setup()
    const books = [createBook()]
    const fetchMock = mockBooksResponse(books)

    render(<App />)

    const searchButton = screen.getByRole('button', { name: 'Buscar Livros' })

    await user.click(searchButton)
    expect(await screen.findAllByRole('listitem')).toHaveLength(1)

    await user.click(searchButton)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))

    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(
      screen.getByText('Harry Potter e a Pedra Filosofal'),
    ).toBeInTheDocument()
  })
})
