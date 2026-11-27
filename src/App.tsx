import { useState } from 'react'
import BookDetails from './components/BookDetails'
import BookList from './components/BookList'
import Header from './components/Header'
import LoadingMessage from './components/LoadingMessage'
import SearchButton from './components/SearchButton'
import { fetchBooks } from './services/potterApi'
import type { Book } from './types/book'
import './App.css'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async () => {
    if (isLoading) {
      return
    }

    setIsLoading(true)

    try {
      const data = await fetchBooks()
      setBooks(data)
    } catch (error) {
      // RF07: o feedback de erro para o usuário será implementado na próxima etapa.
      console.error('Não foi possível buscar os livros.', error)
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
