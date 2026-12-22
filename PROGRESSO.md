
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
