# Catálogo de Livros

Aplicação web para cadastrar, listar e remover livros, feita com React e TypeScript. Cada livro tem título, autor e status de leitura (Lido ou Não lido).

## Tecnologias

- React com TypeScript (criado com Vite)
- Axios para as requisições HTTP
- API pública `restful-api.dev` para armazenar os livros

## Funcionalidades

- Listar os livros cadastrados (GET)
- Cadastrar um novo livro (POST)
- Remover um livro (DELETE)
- Mensagens de carregamento e de erro, com tratamento por `try/catch`

## Estrutura do projeto

- `src/types/book.ts`: tipos e interfaces (`Book`, `NewBook`, `BookStatus` e props dos componentes)
- `src/services/bookApi.ts`: funções `getBooks`, `addBook` e `deleteBook`
- `src/services/bookStorage.ts`: guarda no navegador os ids dos livros cadastrados
- `src/components/BookForm.tsx`: formulário de cadastro
- `src/components/BookList.tsx`: lista de livros
- `src/components/BookItem.tsx`: item da lista, com o botão de remover
- `src/App.tsx`: junta tudo, controla o estado (`books`, `loading` e `error`) e chama a API

## Como executar

1. Clone o repositório e entre na pasta:

```
git clone https://github.com/viniciuslira08/catalogo-livros.git
cd catalogo-livros
```

2. Instale as dependências:

```
npm install
```

3. Crie o arquivo `.env` a partir do modelo:

```
cp .env.example .env
```

O arquivo `.env.example` já contém o endereço da API (`VITE_API_URL=https://api.restful-api.dev/objects`).

4. Inicie o projeto:

```
npm run dev
```

Abra no navegador o endereço que aparecer no terminal.

## Como os dados são guardados

Cada livro é salvo na `restful-api.dev`, com o título no campo `name` e o autor e o status dentro de `data`. Como o `GET /objects` dessa API só devolve objetos de exemplo, o aplicativo guarda no `localStorage` do navegador os ids dos livros cadastrados e busca os livros por esses ids.

Por causa disso, os livros aparecem apenas no navegador em que foram cadastrados. Eles não aparecem em outro computador e deixam de aparecer se os dados do navegador forem limpos.