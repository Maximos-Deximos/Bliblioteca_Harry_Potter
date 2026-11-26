import type { Book } from '../types/book'
import BookListItem from './BookListItem'

type BookListProps = {
  books: Book[]
}

function BookList({ books }: BookListProps) {
  return (
    <section className="book-list-section" aria-labelledby="book-list-title">
      <h2 id="book-list-title" className="book-list-section__title">
        Livros encontrados
      </h2>

      <ul className="book-list">
        {books.map((book) => (
          <BookListItem key={book.number} book={book} />
        ))}
      </ul>
    </section>
  )
}

export default BookList
