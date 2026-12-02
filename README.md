# API Client de computadores

Aplicação web para listar, cadastrar, editar e excluir computadores usando **Next.js**, **React**, **Tailwind CSS** e componentes no padrão **shadcn/ui**. Os dados são persistidos no [MockAPI](https://mockapi.io/).

## Requisitos

- Node.js 20 ou superior
- Um projeto MockAPI com o recurso `computadores`

O recurso deve ter os campos `marca` e `modelo`. O MockAPI gera o campo `id` automaticamente.

## Configuração

1. Crie um projeto no MockAPI e adicione um recurso chamado `computador`.
2. Crie `.env.local` na raiz e configure a URL do recurso:

   ```env
   NEXT_PUBLIC_MOCKAPI_URL=https://6b109cc11d9340df4e95d178.mockapi.io/computador
   ```

4. Instale as dependências e inicie o servidor local:

   ```bash
   npm install
   npm run dev
   ```

   Acesse [http://localhost:3000](http://localhost:3000).

## Produção na Vercel

1. Importe `1Nata1/ProvaWeb` na [Vercel](https://vercel.com/new).
2. Em **Environment Variables**, configure `NEXT_PUBLIC_MOCKAPI_URL` com `https://6b109cc11d9340df4e95d178.mockapi.io/computador`.
3. Faça o deploy. A Vercel detecta Next.js e publica automaticamente a cada push para `main`.

A mesma variável está no `.env.example` para facilitar a configuração local.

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
