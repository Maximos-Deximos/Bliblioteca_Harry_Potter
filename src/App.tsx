import { useState } from 'react'
import BookDetails from './components/BookDetails'
import BookList from './components/BookList'
import ErrorMessage from './components/ErrorMessage'
import Header from './components/Header'
import LoadingMessage from './components/LoadingMessage'
import SearchButton from './components/SearchButton'
import { fetchBooks } from './services/potterApi'
import type { Book } from './types/book'
import './App.css'

const SEARCH_ERROR_MESSAGE =
  'Não foi possível buscar os livros. Verifique sua conexão e tente novamente.'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (isLoading) {
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const data = await fetchBooks()
      setBooks(data)
    } catch {
      setError(SEARCH_ERROR_MESSAGE)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book)
  }

  const handleCloseDetails = () => {
    setSelectedBook(null)
  }

  return (
    <div className="app">
      <main className="app__content">
        <Header />

        <section className="search-section" aria-label="Busca de livros">
          <SearchButton onClick={handleSearch} disabled={isLoading} />
        </section>

        {isLoading && <LoadingMessage />}

        {error && <ErrorMessage message={error} onRetry={handleSearch} />}

        {selectedBook && (
          <BookDetails book={selectedBook} onClose={handleCloseDetails} />
        )}

        {books.length > 0 && (
          <BookList books={books} onSelectBook={handleSelectBook} />
        )}
      </main>
    </div>
  )
}

export default App
