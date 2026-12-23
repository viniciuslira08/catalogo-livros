import type { BookItemProps } from "../types/book";

function BookItem({ book, onDeleteBook }: BookItemProps) {
  return (
    <li>
      <div className="book-info">
        <div className="book-title">
          <strong>{book.title}</strong>
        </div>
        <div className="book-author">{book.author}</div>
        <div className="book-status">{book.status}</div>
      </div>
      <button type="button" onClick={() => onDeleteBook(book._id)}>
        Remover
      </button>
    </li>
  );
}

export default BookItem;