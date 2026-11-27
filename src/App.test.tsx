import { act, render, screen, waitFor, within } from '@testing-library/react'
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

describe('RF03 - exibição da lista', () => {
  it('T03: cada item exibe título e ano, sem capa ou sinopse', async () => {
    const user = userEvent.setup()
    const books = [
      createBook(),
      createBook({
        number: 2,
        title: 'Harry Potter e a Câmara Secreta',
        releaseDate: 'Jul 2, 1998',
        description: 'Outra sinopse de teste.',
        index: 1,
      }),
    ]
    mockBooksResponse(books)

    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Buscar Livros' }))

    const items = await screen.findAllByRole('listitem')
    expect(items).toHaveLength(2)

    expect(
      within(items[0]).getByText('Harry Potter e a Pedra Filosofal'),
    ).toBeInTheDocument()
    expect(within(items[0]).getByText('1997')).toBeInTheDocument()
    expect(within(items[1]).getByText('1998')).toBeInTheDocument()

    const list = screen.getByRole('list')
    expect(within(list).queryAllByRole('img')).toHaveLength(0)
    expect(screen.queryByText('Sinopse de teste.')).not.toBeInTheDocument()
    expect(
      screen.queryByText('Outra sinopse de teste.'),
    ).not.toBeInTheDocument()
  })
})

describe('RF04 - seleção e detalhes do livro', () => {
  it('T04: exibe o card de detalhes ao selecionar um livro', async () => {
    const user = userEvent.setup()
    mockBooksResponse([createBook()])

    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Buscar Livros' }))
    await user.click(
      await screen.findByRole('button', {
        name: /harry potter e a pedra filosofal/i,
      }),
    )

    const card = await screen.findByRole('article')

    expect(
      within(card).getByRole('heading', {
        name: 'Harry Potter e a Pedra Filosofal',
      }),
    ).toBeInTheDocument()
  })

  it('T05: o card exibe título, ano, descrição, capa e páginas', async () => {
    const user = userEvent.setup()
    const book = createBook()
    mockBooksResponse([book])

    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Buscar Livros' }))
    await user.click(
      await screen.findByRole('button', {
        name: /harry potter e a pedra filosofal/i,
      }),
    )

    const card = await screen.findByRole('article')

    expect(within(card).getByText('Publicado em 1997')).toBeInTheDocument()
    expect(within(card).getByText('Sinopse de teste.')).toBeInTheDocument()
    expect(within(card).getByText('223 páginas')).toBeInTheDocument()

    const cover = within(card).getByRole('img', {
      name: /capa do livro harry potter e a pedra filosofal/i,
    })
    expect(cover).toHaveAttribute('src', book.cover)
  })
})

describe('RF05 - fechar detalhes', () => {
  it('T06: oculta o card e mantém a lista acessível sem nova busca', async () => {
    const user = userEvent.setup()
    const fetchMock = mockBooksResponse([createBook()])

    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Buscar Livros' }))
    await user.click(
      await screen.findByRole('button', {
        name: /harry potter e a pedra filosofal/i,
      }),
    )

    const card = await screen.findByRole('article')
    await user.click(within(card).getByRole('button', { name: 'Fechar' }))

    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

type MockResponse = {
  ok: boolean
  status: number
  json: () => Promise<Book[]>
}

describe('RF06 - feedback de carregamento', () => {
  it('T07: exibe "Buscando livros..." e desabilita o botão durante a consulta', async () => {
    const user = userEvent.setup()
    let resolveFetch!: (response: MockResponse) => void
    const pendingResponse = new Promise<MockResponse>((resolve) => {
      resolveFetch = resolve
    })
    const fetchMock = vi.fn().mockReturnValue(pendingResponse)
    vi.stubGlobal('fetch', fetchMock)

    render(<App />)
    const searchButton = screen.getByRole('button', { name: 'Buscar Livros' })

    await user.click(searchButton)

    expect(screen.getByText('Buscando livros...')).toBeInTheDocument()
    expect(searchButton).toBeDisabled()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    await act(async () => {
      resolveFetch({
        ok: true,
        status: 200,
        json: async () => [createBook()],
      })
    })

    expect(
      await screen.findByText('Harry Potter e a Pedra Filosofal'),
    ).toBeInTheDocument()
    expect(screen.queryByText('Buscando livros...')).not.toBeInTheDocument()
    expect(searchButton).toBeEnabled()
  })
})

describe('RF07 - tratamento de erros', () => {
  it('T08: exibe mensagem de erro e permite tentar novamente', async () => {
    const user = userEvent.setup()
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => [createBook()],
      })
    vi.stubGlobal('fetch', fetchMock)

    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Buscar Livros' }))

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(
      'Não foi possível buscar os livros. Verifique sua conexão e tente novamente.',
    )

    await user.click(
      within(alert).getByRole('button', { name: 'Tentar novamente' }),
    )

    expect(
      await screen.findByText('Harry Potter e a Pedra Filosofal'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
