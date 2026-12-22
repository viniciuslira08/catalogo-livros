import axios from "axios";
import type { Book, BookStatus, NewBook } from "../types/book";
import { addSavedId, getSavedIds, removeSavedId } from "./bookStorage";

const API_URL = import.meta.env.VITE_API_URL;

interface ApiBook {
  id: string;
  name: string;
  data: { author?: string; status?: BookStatus } | null;
}

function toBook(item: ApiBook): Book {
  return {
    _id: item.id,
    title: item.name,
    author: item.data?.author ?? "",
    status: item.data?.status ?? "Não lido",
  };
}

function isBook(item: ApiBook): boolean {
  return Boolean(item.data?.author && item.data?.status);
}

export async function getBooks(): Promise<Book[]> {
  try {
    const ids = getSavedIds();
    if (ids.length === 0) return [];

    const params = new URLSearchParams();
    ids.forEach((id) => params.append("id", id));

    const response = await axios.get<ApiBook[]>(
      `${API_URL}?${params.toString()}`
    );
    return response.data.filter(isBook).map(toBook);
  } catch (error) {
    console.error("Erro ao buscar livros:", error);
    throw new Error("Não foi possível carregar os livros.");
  }
}

export async function addBook(newBook: NewBook): Promise<Book> {
  try {
    const response = await axios.post<ApiBook>(API_URL, {
      name: newBook.title,
      data: { author: newBook.author, status: newBook.status },
    });
    addSavedId(response.data.id);
    return toBook(response.data);
  } catch (error) {
    console.error("Erro ao cadastrar livro:", error);
    throw new Error("Não foi possível cadastrar o livro.");
  }
}

export async function deleteBook(id: string): Promise<void> {
  try {
    await axios.delete(`${API_URL}/${id}`);
    removeSavedId(id);
  } catch (error) {
    console.error("Erro ao remover livro:", error);
    throw new Error("Não foi possível remover o livro.");
  }
}