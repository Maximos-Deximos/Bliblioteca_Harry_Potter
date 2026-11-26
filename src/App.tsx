import Header from './components/Header'
import SearchButton from './components/SearchButton'
import './App.css'

function App() {
  const handleSearch = () => {
    // RF02: a consulta à API será implementada na próxima etapa.
  }

  return (
    <div className="app">
      <main className="app__content">
        <Header />

        <section className="search-section" aria-label="Busca de livros">
          <SearchButton onClick={handleSearch} />
        </section>
      </main>
    </div>
  )
}

export default App
