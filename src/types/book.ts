export type BookStatus = "Lido" | "Não lido";

export interface NewBook {
  title: string;
  author: string;
  status: BookStatus;
}

export interface Book extends NewBook {
  _id: string;
}

export interface BookFormProps {
  onAddBook: (book: NewBook) => Promise<void>;
}

export interface BookItemProps {
  book: Book;
  onDeleteBook: (id: string) => Promise<void>;
}

export interface BookListProps {
  books: Book[];
  onDeleteBook: (id: string) => Promise<void>;
}
