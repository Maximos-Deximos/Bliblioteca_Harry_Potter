import { useState } from 'react'
import BookList from './components/BookList'
import Header from './components/Header'
import SearchButton from './components/SearchButton'
import { fetchBooks } from './services/potterApi'
import type { Book } from './types/book'
import './App.css'

function App() {
  const [books, setBooks] = useState<Book[]>([])

  const handleSearch = async () => {
    try {
      const data = await fetchBooks()
      setBooks(data)
    } catch (error) {
      // RF07: o feedback de erro para o usuário será implementado na próxima etapa.
      console.error('Não foi possível buscar os livros.', error)
    }
  }

  return (
    <div className="app">
      <main className="app__content">
        <Header />

        <section className="search-section" aria-label="Busca de livros">
          <SearchButton onClick={handleSearch} />
        </section>

        {books.length > 0 && <BookList books={books} />}
      </main>
    </div>
  )
}

export default App
