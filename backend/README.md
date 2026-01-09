# Backend

## Run locally (recommended)
1. Start Postgres:
   - `make dev-db`
2. Copy `.env.example` to `.env` at repo root (used by Docker Compose).
   If you want FastAPI to read it during `make dev-api`, copy it to `backend/.env` too.
3. Install backend:
   - `pip install -e "backend[dev]"`
4. Run migrations:
   - `make migrate-up`
5. Run API:
   - `make dev-api`

API runs at http://localhost:3000
Docs at http://localhost:3000/api/docs

## Run in docker
- `docker compose up --build api db`

## Export OpenAPI
- `make openapi-export`

## Production notes
- Set `JWT_SECRET` via environment (required when `ENV=prod`).
- Configure `CORS_ORIGINS` and `SERVE_STATIC` for your deployment domain.
- `/api/auth/token` is rate limited to 5 requests/minute per client IP.
- `/api/users` read endpoints now require authentication; obtain a bearer token via `/api/auth/token`.
