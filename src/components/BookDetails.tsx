import type { Book } from '../types/book'
import { extractYear } from '../utils/formatYear'

type BookDetailsProps = {
  book: Book
  onClose: () => void
}

function BookDetails({ book, onClose }: BookDetailsProps) {
  return (
    <article className="book-details" aria-labelledby="book-details-title">
      <img
        className="book-details__cover"
        src={book.cover}
        alt={`Capa do livro ${book.title}`}
        decoding="async"
      />

      <div className="book-details__content">
        <div className="book-details__header">
          <h2 id="book-details-title" className="book-details__title">
            {book.title}
          </h2>

          <button
            type="button"
            className="book-details__close"
            onClick={onClose}
          >
            Fechar
          </button>
        </div>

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
