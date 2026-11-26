import type { Book } from '../types/book'
import BookListItem from './BookListItem'

type BookListProps = {
  books: Book[]
  onSelectBook: (book: Book) => void
}

function BookList({ books, onSelectBook }: BookListProps) {
  return (
    <section className="book-list-section" aria-labelledby="book-list-title">
      <h2 id="book-list-title" className="book-list-section__title">
        Livros encontrados
      </h2>

      <ul className="book-list">
        {books.map((book) => (
          <BookListItem
            key={book.number}
            book={book}
            onSelect={onSelectBook}
          />
        ))}
      </ul>
    </section>
  )
}

export default BookList
