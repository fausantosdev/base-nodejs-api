# Base Node.js API

API HTTP para usuários, autenticação, posts, reações e arquivos. O projeto usa
Express, Sequelize/PostgreSQL, Redis e armazenamento local ou S3.

## Arquitetura

O código está organizado em camadas para permitir a evolução para uma Clean
Architecture pragmática:

- `src/http`: adaptadores HTTP (rotas, controllers e middlewares).
- `src/services`: casos de uso e regras de aplicação.
- `src/data`: adaptadores de persistência e cache.
- `src/shared`: infraestrutura transversal, erros e providers.

Novas regras de negócio devem entrar em um serviço/caso de uso e receber suas
dependências pelo construtor. Controllers não devem acessar repositórios ou SDKs
de infraestrutura diretamente.

## Configuração

Crie um arquivo `.env` com, no mínimo:

```dotenv
NODE_ENV=development
PORT=3337
DB_DIALECT=postgres
DB_HOST=localhost
DB_DATABASE=base_api
DB_USERNAME=postgres
DB_PASSWORD=postgres
REDIS_URL=localhost
REDIS_PORT=6379
JWT_SECRET=troque-por-um-segredo-longo
JWT_EXPIRATION_TIME=15m
APP_KEY=troque-por-um-segredo-longo
SALT_ROUNDS=12
STORAGE_DRIVER=local
STORAGE_URL=http://localhost:3337/files
```

Crie também os diretórios `storage/tmp` e `storage/uploads` quando usar o driver
local. Nunca versione segredos reais.

## Comandos

```bash
npm install
npx sequelize-cli db:migrate
npm run dev
npm test
```

## Documentação da API

Com o servidor no ar, a documentação interativa (Swagger UI) fica em
`http://localhost:3337/api-docs`. A especificação OpenAPI é manual e fica na
pasta `docs/`, organizada por domínio (auth, users, posts e files), desacoplada
do código das rotas.

Rotas protegidas exigem o header `Authorization: Bearer <token>`, com o token
retornado no sign-in.

| Método | Rota | Descrição | Autenticação |
| --- | --- | --- | --- |
| POST | `/auth/sign-up` | Cadastrar usuário | Não |
| POST | `/auth/sign-in` | Fazer login | Não |
| POST | `/auth/forgot-password` | Solicitar recuperação de senha | Não |
| POST | `/auth/reset-password` | Redefinir senha com o token | Não |
| POST | `/auth/token-refresh` | Renovar o token de acesso | Sim |
| POST | `/auth/logout` | Encerrar a sessão | Sim |
| POST | `/user` | Criar usuário | Não |
| GET | `/user` ou `/user/:username` | Listar usuários ou buscar pelo username | Sim |
| GET | `/user/profile/me` | Perfil do usuário logado | Sim |
| PUT | `/user` | Atualizar dados do usuário logado | Sim |
| PATCH | `/user` | Atualizar avatar do usuário logado | Sim |
| DELETE | `/user` | Excluir a própria conta | Sim |
| POST | `/post` ou `/post/:reference_post` | Criar post ou comentar em um post | Sim |
| GET | `/post` ou `/post/:id` | Listar posts ou buscar pelo ID | Sim |
| GET | `/post/:id/comments` | Listar comentários de um post | Sim |
| PUT | `/post/:id` | Atualizar post (autor) | Sim |
| DELETE | `/post/:id` | Excluir post (autor) | Sim |
| PATCH | `/post/:id/like` | Curtir/descurtir post (toggle) | Sim |
| POST | `/file` | Enviar arquivo (multipart, campo `file`) | Sim |
| GET | `/file` ou `/file/:id` | Listar arquivos do usuário ou buscar pelo ID | Sim |
| DELETE | `/file/:id` | Excluir arquivo (dono) | Sim |
| DELETE | `/file/pending/delete` | Remover arquivos pendentes (admin) | Sim (admin) |

## Regras de segurança relevantes

- Endpoints que alteram recursos usam o usuário autenticado para aplicar
  ownership.
- Arquivos só podem ser anexados pelo usuário que os enviou e enquanto estão
  pendentes.
- Tokens de recuperação de senha são persistidos como SHA-256, nunca em texto
  puro.
- Respostas da API nunca expõem `password_hash` nem os campos de recuperação
  de senha.
- A limpeza de arquivos pendentes exige privilégio administrativo e deve, em
  produção, ser chamada por um job interno com credencial de serviço.
