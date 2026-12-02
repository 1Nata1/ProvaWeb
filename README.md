# API Client de computadores

Aplicação web para listar, cadastrar, editar e excluir computadores usando **Next.js**, **React**, **Tailwind CSS** e componentes no padrão **shadcn/ui**. Os dados são persistidos no [MockAPI](https://mockapi.io/).

## Requisitos

- Node.js 20 ou superior
- Um projeto MockAPI com o recurso `computadores`

O recurso deve ter os campos `marca` e `modelo`. O MockAPI gera o campo `id` automaticamente.

## Configuração

1. Crie um projeto no MockAPI e adicione um recurso chamado `computadores`.
2. Copie a URL completa do endpoint do recurso. Ela normalmente tem o formato `https://<project-id>.mockapi.io/api/v1/computadores`.
3. Crie `.env.local` na raiz e configure:

   ```env
   NEXT_PUBLIC_MOCKAPI_URL=https://<project-id>.mockapi.io/api/v1/computadores
   ```

4. Instale as dependências e inicie o servidor local:

   ```bash
   npm install
   npm run dev
   ```

   Acesse [http://localhost:3000](http://localhost:3000).

## Produção no GitHub Pages

O workflow `.github/workflows/deploy.yml` publica automaticamente no GitHub Pages quando há um push para `main`.

1. Nas configurações do repositório, em **Settings → Pages**, selecione **GitHub Actions** como fonte de publicação.
2. Em **Settings → Secrets and variables → Actions → Variables**, crie a variável `NEXT_PUBLIC_MOCKAPI_URL` com a URL completa do recurso `computadores`.
3. Faça push para `main` ou execute manualmente o workflow **Deploy to GitHub Pages** na aba **Actions**.

Após o workflow concluir, o site estará disponível em `https://1nata1.github.io/ProvaWeb/`.

Para executar uma build de produção localmente:

```bash
npm run build
npm start
```

## Operações

- **Listar e buscar** por ID, marca ou modelo
- **Cadastrar** computador
- **Editar** marca e modelo
- **Excluir** computador com confirmação

As requisições usam os endpoints REST padrão do MockAPI: `GET` e `POST` no recurso, `PUT` e `DELETE` em `/computadores/:id`.
