# Appointment API

A REST API for appointments and stores, built with **Bun** and **Fastify**. It provides user authentication (register and sign-in with a JWT issued as an httpOnly cookie), store (stores) and appointment management, with data validation via **Zod**, and API documentation via OpenAPI (Swagger UI at `/docs`).

The Front-end for this APi can be access in [Appointment](https://github.com/felipesouza91/appointments)

## Technologies

- [Bun](https://bun.com) — main runtime
- [Fastify](https://fastify.dev) — HTTP framework
- [Drizzle ORM](https://orm.drizzle.team) + PostgreSQL — persistence (schema and migrations)
- [Zod](https://zod.dev) — input/output validation
- [jsonwebtoken](https://jwt.io) — authentication (JWT)
- [Awilix](https://awilix.js.org) — dependency injection (DI)
- Fastify plugins: `@fastify/cookie`, `@fastify/cors`, `@fastify/swagger`, `@fastify/swagger-ui`, `@fastify/type-provider-zod`
- [lefthook](https://lefthook.com) + commitlint — git hooks and commit conventions
- TypeScript

## Requirements

- [Bun](https://bun.com) (version >= 1.4)
- PostgreSQL (or Docker to start the database via `docker-compose.yml`)
- Environment variables (copy `.env-exemple` to `.env`):

```bash
DATABASE_URL="postgresql://docker:docker@localhost:5432/appointment_api"
TOKEN_SECRET=<at least 64 characters>
TOKEN_EXPIRATION_TIME=3600
COOKIE_SECRET=...
COOKIE_EXPIRATION_TIME=3600
ALLOWED_ORIGINS=*
```

## How to start the project

1. Install dependencies:

```bash
bun install
```

2. Copy the example environment file:

```bash
cp .env-exemple .env
```

3. Start the PostgreSQL database (optional, uses Docker):

```bash
docker compose up -d
```

4. Apply the migrations:

```bash
bun run migrate
```

5. Start the server in development mode:

```bash
bun run dev
```

The server is available at `http://localhost:3000` (port set by `PORT`, default 3000). The interactive API documentation is at `http://localhost:3000/docs`.

Other useful commands: `bun run test` (tests), `bun run typecheck` (typecheck), `bun run generate` (generate Drizzle migrations), `bun run build:app` (build), and `bun run start` (start in production). Example requests are in `api.http`.
