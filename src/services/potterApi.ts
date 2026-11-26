import type { Book } from '../types/book'

export const BOOKS_ENDPOINT =
  'https://potterapi-fedeperin.vercel.app/pt/books'

export async function fetchBooks(): Promise<Book[]> {
  const response = await fetch(BOOKS_ENDPOINT)

  if (!response.ok) {
    throw new Error(`Falha ao buscar livros (status ${response.status})`)
  }

  return (await response.json()) as Book[]
}
