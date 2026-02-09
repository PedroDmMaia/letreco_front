# Letreco — Frontend

Repositório **somente do frontend** do jogo Letreco (Angular). A raiz deste repo é o app Angular (sem pastas `letreco/` ou `portifolio/`).

## Estrutura correta no Git

Na raiz do repositório devem aparecer apenas os arquivos do app, por exemplo:

- `angular.json`, `package.json`, `vercel.json`
- `src/`, `public/`
- `.gitignore`, `README.md`

**Se no GitHub aparecem pastas `letreco/frontend` e `portifolio`**, o repo foi criado a partir da pasta errada. Para corrigir:

1. Numa pasta vazia: `git clone <url-do-repo-front> letreco-front && cd letreco-front`
2. Se existirem `letreco/` ou `portifolio/`, apague-as:  
   `rm -rf letreco portifolio` (ou no Windows: `rmdir /s /q letreco portifolio`).
3. Se o app estiver dentro de `letreco/frontend`, mova o conteúdo para a raiz:  
   mover tudo de `letreco/frontend/*` para a raiz e depois apagar `letreco/`.
4. `git add -A && git commit -m "chore: repo só com front na raiz" && git push`

Ou, a partir da pasta do front (onde está o `angular.json`):  
`git init && git remote add origin <url-do-repo-front> && git add . && git commit -m "chore: init front only" && git push -u origin main --force`  
(use `--force` só se o repo for só do front e você quiser reescrever o histórico.)

## URL do backend (.env e deploy)

A URL da API fica no **`.env`** na raiz do projeto:

```env
API_URL=https://letreco-back.onrender.com
```

- **Local:** o script `scripts/set-env.js` lê o `.env` e gera `src/app/env.ts` antes do build. Use `.env.example` como modelo se não tiver `.env`.
- **Deploy (Vercel):** defina a variável de ambiente no projeto para o build usar a URL correta.

## Deploy na Vercel

1. Conecte este repositório no [Vercel](https://vercel.com).
2. **Root Directory:** deixe em branco (a raiz já é o app).
3. **Variáveis de ambiente:** em **Settings → Environment Variables** adicione:
   - **Name:** `API_URL`
   - **Value:** `https://letreco-back.onrender.com`
   - **Environment:** Production (e Preview se quiser).
4. O comando de build (`npm run build`) já roda `node scripts/set-env.js` antes do `ng build`, então o `API_URL` da Vercel será usado no build.
5. Build e output vêm do `vercel.json` (já configurado).

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
