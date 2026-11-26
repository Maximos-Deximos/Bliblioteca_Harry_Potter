import type { Book } from '../types/book'

type BookListItemProps = {
  book: Book
}

function BookListItem({ book }: BookListItemProps) {
  return <li className="book-list__item">{book.title}</li>
}

export default BookListItem
