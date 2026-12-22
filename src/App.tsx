import { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import { addBook, deleteBook, getBooks } from "./services/bookApi";
import type { Book, NewBook } from "./types/book";

function getMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Ocorreu um erro inesperado.";
}

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBooks() {
      try {
        const data = await getBooks();
        setBooks(data);
      } catch (err) {
        setError(getMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  async function handleAddBook(newBook: NewBook) {
    try {
      setError("");
      const createdBook = await addBook(newBook);
      setBooks((current) => [...current, createdBook]);
    } catch (err) {
      setError(getMessage(err));
    }
  }

  async function handleDeleteBook(id: string) {
    try {
      setError("");
      await deleteBook(id);
      setBooks((current) => current.filter((book) => book._id !== id));
    } catch (err) {
      setError(getMessage(err));
    }
  }

  return (
    <main>
      <h1>Catálogo de Livros</h1>
      <BookForm onAddBook={handleAddBook} />
      {error && <p role="alert">{error}</p>}
      {loading ? (
        <p>Carregando livros...</p>
      ) : (
        <BookList books={books} onDeleteBook={handleDeleteBook} />
      )}
    </main>
  );
}

export default App;