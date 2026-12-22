import type { BookListProps } from "../types/book";
import BookItem from "./BookItem";

function BookList({ books, onDeleteBook }: BookListProps) {
  if (books.length === 0) {
    return <p>Nenhum livro cadastrado ainda.</p>;
  }

  return (
    <ul>
      {books.map((book) => (
        <BookItem key={book._id} book={book} onDeleteBook={onDeleteBook} />
      ))}
    </ul>
  );
}

export default BookList;