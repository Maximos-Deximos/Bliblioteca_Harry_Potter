import type { Book } from '../types/book'
import { extractYear } from '../utils/formatYear'

type BookListItemProps = {
  book: Book
}

function BookListItem({ book }: BookListItemProps) {
  return (
    <li className="book-list__item">
      <span className="book-list__title">{book.title}</span>
      <span className="book-list__year">{extractYear(book.releaseDate)}</span>
    </li>
  )
}

export default BookListItem
