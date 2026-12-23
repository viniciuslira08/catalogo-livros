
## Dia 22 de Dezembro:
- Criada a pasta do projeto `catalogo-livros` e aberta no VSCode.
- Criado o projeto com Vite, React e TypeScript (template `react-ts`), usando ESLint como linter.
- Instalada a dependência `axios` para as requisições à API.
- Criadas as pastas `src/types`, `src/services` e `src/components`.
- Inicializado o repositório Git, definida a branch principal como `main` e conectado ao repositório remoto no GitHub.
- Criado o arquivo `src/types/book.ts` com os tipos `BookStatus`, `NewBook` e `Book` e as interfaces das props dos componentes.
- Verificado que o `crudcrud.com` está fora do ar (redireciona para outro site), então a API foi trocada para a `restful-api.dev`, que aceita GET, POST, PUT e DELETE.
- Configurado o endereço da API na variável `VITE_API_URL` do arquivo `.env`, que fica fora do Git, e criado o `.env.example` como modelo.
- Definido que cada livro será salvo com o título em `name` e o autor e o status dentro de `data`.
- Criado o serviço `src/services/bookApi.ts` com `getBooks`, `addBook` e `deleteBook`, usando `axios`, `try/catch` e mensagens de erro amigáveis. O serviço traduz `id` para `_id` e `name` para `title`.
- Criados os componentes `BookItem`, `BookList` e `BookForm`, com props tipadas, e integrados no `App.tsx` com `useState` e `useEffect` (estados `books`, `loading` e `error`).
- Descoberto que o `GET /objects` da `restful-api.dev` só devolve objetos de exemplo, e não os livros cadastrados, então a lista sumia ao recarregar a página.
- Solução adotada: guardar os ids dos livros no `localStorage` (`src/services/bookStorage.ts`) e buscar os livros na API por esses ids, em uma única chamada. Assim o projeto não precisa de servidor local.
- Limitação conhecida: os ids ficam no navegador, então os livros não aparecem em outro computador nem depois de limpar os dados do navegador.
- Testado o ciclo completo: cadastrar, recarregar com F5 e a lista continuar, remover e o livro não voltar.
- Pendente: atualizar o `README.md`, que ainda é o padrão do Vite, e aguardar a resposta do professor sobre a API (ticket `#BR-166016`).

## Teste final do CRUD 23 de Dezembro:

- Cadastro, listagem e remoção testados no navegador com a restful-api.dev.
- Livro cadastrado continuou na lista após F5 e, depois de removido, não voltou após novo F5.
- README substituído pela documentação do projeto.
- Aguardando resposta do professor (ticket #BR-166016) sobre a API a usar.
