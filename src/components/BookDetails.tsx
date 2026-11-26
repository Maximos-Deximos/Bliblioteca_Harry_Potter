import type { Book } from '../types/book'
import { extractYear } from '../utils/formatYear'

type BookDetailsProps = {
  book: Book
}

function BookDetails({ book }: BookDetailsProps) {
  return (
    <article className="book-details" aria-labelledby="book-details-title">
      <img
        className="book-details__cover"
        src={book.cover}
        alt={`Capa do livro ${book.title}`}
        decoding="async"
      />

      <div className="book-details__content">
        <h2 id="book-details-title" className="book-details__title">
          {book.title}
        </h2>

        <p className="book-details__meta">
          <span>Publicado em {extractYear(book.releaseDate)}</span>
          {book.pages > 0 && <span>{book.pages} páginas</span>}
        </p>

        <p className="book-details__description">{book.description}</p>
      </div>
    </article>
  )
}

export default BookDetails
