import type { BookItemProps } from "../types/book";

function BookItem({ book, onDeleteBook }: BookItemProps) {
  return (
    <li>
      <strong>{book.title}</strong> — {book.author} ({book.status})
      <button type="button" onClick={() => onDeleteBook(book._id)}>
        Remover
      </button>
    </li>
  );
}

export default BookItem;