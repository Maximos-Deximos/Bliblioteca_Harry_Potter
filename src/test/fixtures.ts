import type { Book } from '../types/book'

export function createBook(overrides: Partial<Book> = {}): Book {
  return {
    number: 1,
    title: 'Harry Potter e a Pedra Filosofal',
    originalTitle: "Harry Potter and the Sorcerer's Stone",
    releaseDate: 'Jun 26, 1997',
    description: 'Sinopse de teste.',
    pages: 223,
    cover: 'https://example.com/covers/1.png',
    index: 0,
    ...overrides,
  }
}
