import type { Book } from '../types/book'
import { extractYear } from '../utils/formatYear'

type BookListItemProps = {
  book: Book
  onSelect: (book: Book) => void
}

function BookListItem({ book, onSelect }: BookListItemProps) {
  return (
    <li className="book-list__item">
      <button
        type="button"
        className="book-list__button"
        onClick={() => onSelect(book)}
      >
        <span className="book-list__title">{book.title}</span>
        <span className="book-list__year">{extractYear(book.releaseDate)}</span>
      </button>
    </li>
  )
}

export default BookListItem
