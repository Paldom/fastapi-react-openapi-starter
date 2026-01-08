# Backend

## Run locally (recommended)
1. Start Postgres:
   - `make dev-db`
2. (Optional) Create `.env` or `.env.local` at the repo root to override defaults.
3. Install backend (from repo root):
   - `pip install -e "backend[dev]"`
4. Run migrations:
   - `make migrate-up`
5. Run API:
   - `make dev-api`

API runs at http://localhost:3000
Docs at http://localhost:3000/api/docs

## Environment

- `ENV` (default: `local`; use `prod` in production)
- `DATABASE_URL` (default: `postgresql+asyncpg://app:app@localhost:5432/app`)
- `JWT_SECRET` (required when `ENV=prod`)
- `CORS_ORIGINS` (comma-separated; default: `http://localhost:5173`)
- `SERVE_STATIC` (default: `true`, serves `backend/static`; set to `false` when using the Vite dev server)
- `ENABLE_DOCS` (default: `true`)
- `JSON_LOGS` (default: `false`)

## Run in docker

Docker Compose uses `./.env`, so ensure a root `.env` file exists.

- `docker compose up --build api db`

## Migrations

- `make migrate-up`
- `make migrate-new m="add_field_name"`

The initial migration creates the `users` table.

## Export OpenAPI

- `make openapi-export`

## Production notes

- Set `ENV=prod` and configure `JWT_SECRET`, `DATABASE_URL`, and `CORS_ORIGINS`.
- Use `make frontend-build` before running with `SERVE_STATIC=true`.
- `/api/auth/token` is rate limited to 5 requests/minute per client IP.
- `/api/auth/me` and `/api/users` read endpoints require bearer auth.
- Responses include `X-Request-ID` for request tracing.
