import { useState } from "react";
import type { FormEvent } from "react";
import type { BookFormProps, BookStatus } from "../types/book";

function BookForm({ onAddBook }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<BookStatus>("Não lido");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (title.trim() === "" || author.trim() === "") {
      return;
    }

    await onAddBook({ title: title.trim(), author: author.trim(), status });

    setTitle("");
    setAuthor("");
    setStatus("Não lido");
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
      />
      <select
        value={status}
        onChange={(event) => setStatus(event.target.value as BookStatus)}
      >
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      <button type="submit">Adicionar</button>
    </form>
  );
}

export default BookForm;