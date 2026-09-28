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

## Regras de segurança relevantes

- Endpoints que alteram recursos usam o usuário autenticado para aplicar
  ownership.
- Arquivos só podem ser anexados pelo usuário que os enviou e enquanto estão
  pendentes.
- Tokens de recuperação de senha são persistidos como SHA-256, nunca em texto
  puro.
- A limpeza de arquivos pendentes exige privilégio administrativo e deve, em
  produção, ser chamada por um job interno com credencial de serviço.
