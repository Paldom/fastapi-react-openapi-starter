# fastapi-react-openapi-starter

FastAPI + React starter with OpenAPI-driven development, comprehensive tooling, and production-ready patterns.

## Features

- Backend: FastAPI with async SQLAlchemy, JWT auth, rate limiting, request ID middleware, structured logging
- Frontend: React 19 + Vite, TanStack Query, Zustand, Tailwind CSS, i18n
- Contract-First: OpenAPI spec exported from backend; generated TypeScript client and MSW mocks
- Quality Gates: Makefile-backed lint/typecheck/security/test (backend) and npm scripts (frontend)
- Testing: Pytest (backend), Vitest + MSW (frontend), mutation testing (Stryker)

## Prerequisites

- Python 3.12+
- Node.js 24+
- Docker & Docker Compose

## Quick Start (Local)

### 1. Optional environment files
- Backend reads `.env` or `.env.local` from the repo root (required for Docker Compose).
- Frontend reads `frontend/.env` (optional). Use `frontend/.env.example` as a starting point.

### 2. Start the database

```bash
make dev-db
```

### 3. Run the backend

```bash
pip install -e "backend[dev]"
make migrate-up
make dev-api
```

The API is available at http://localhost:3000 with docs at http://localhost:3000/api/docs

### 4. Run the frontend

```bash
cd frontend
npm ci
npm run dev
```

The frontend runs at http://localhost:5173

## Environment

Backend (.env or .env.local in repo root):

- `ENV` (default: `local`; use `prod` in production)
- `DATABASE_URL` (default: `postgresql+asyncpg://app:app@localhost:5432/app`)
- `JWT_SECRET` (required when `ENV=prod`)
- `CORS_ORIGINS` (comma-separated; default: `http://localhost:5173`)
- `SERVE_STATIC` (default: `true`, set to `false` when using the Vite dev server)
- `ENABLE_DOCS` (default: `true`)

Frontend (`frontend/.env`):

- `VITE_API_BASE_URL` (default: `/api`)
- `VITE_ENABLE_MOCKS` (dev-only; set to `false` to disable MSW)

## Docker Development

Docker Compose uses `./.env`, so ensure a root `.env` file exists (it can be empty if you rely on defaults).

```bash
# Backend + Database only
docker compose up --build api db

# Full stack including frontend
docker compose --profile dev up --build
```

## Project Structure

```
.
├── backend/                  # FastAPI application
│   ├── src/                  # Source code (feature-first organization)
│   ├── tests/                # Pytest tests
│   └── alembic/              # Database migrations
├── frontend/                 # React + Vite application
│   ├── src/                  # Source code
│   │   ├── features/         # Feature modules
│   │   └── shared/           # Shared components, hooks, API client
│   └── public/               # Static assets, i18n files
├── openapi/                  # OpenAPI specification (contract)
├── Makefile                  # Development commands
└── docker-compose.yml        # Local development services
```

## Verify (Quality Gates)

Backend (requires DB running):

```bash
make lint
make typecheck
make security
make test
```

Frontend:

```bash
cd frontend
npm run lint
npm run typecheck
npm run test:coverage
npm run test:mutation
```

## Contract-First Development

1. Modify backend routes/schemas.
2. Export OpenAPI: `make openapi-export`
3. Regenerate frontend client: `cd frontend && npm run api:gen`
4. Commit the updated `openapi/openapi.json`

## Migration Notes

- Alembic migrations live in `backend/alembic`.
- Run `make migrate-up` after pulling schema changes.
- Create a new revision with `make migrate-new m="add_field_name"` before changing models.
- The initial migration creates the `users` table.

## API Notes

- Base path is `/api`. The OpenAPI spec paths do not include the `/api` prefix.
- `/api/auth/token` expects `application/x-www-form-urlencoded` with `username` and `password`.
- Protected endpoints (`/api/auth/me`, `/api/users`, `/api/users/{id}`) require `Authorization: Bearer <token>`.
- Pagination for `/api/users` uses `limit` (1-1000) and `offset` (>= 0).
- Error responses use `{"error": {"code": "...", "message": "..."}}` for app errors; validation errors use FastAPI's `detail` list.
- `/api/auth/token` is rate limited to 5 requests/minute per client IP.
- Responses include `X-Request-ID` (generated if not provided) for tracing.

Example flow:

```bash
curl -X POST http://localhost:3000/api/users \
  -H 'Content-Type: application/json' \
  -d '{"email":"user@example.com","password":"SuperSecret123"}'

curl -X POST http://localhost:3000/api/auth/token \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'username=user@example.com&password=SuperSecret123'
```

## API Endpoints

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/health/live` | GET | No | Liveness probe |
| `/api/health/ready` | GET | No | Readiness probe (includes DB check) |
| `/api/auth/token` | POST | No | Login (rate limited: 5/min) |
| `/api/auth/me` | GET | Yes | Current user profile |
| `/api/users` | POST | No | Create user |
| `/api/users` | GET | Yes | List users (paginated) |
| `/api/users/{id}` | GET | Yes | Get user by ID |

## What Changed and Why

- User read endpoints are protected with bearer auth to avoid exposing profile data.
- The auth token endpoint is rate limited to reduce brute-force attempts.
- Request ID middleware adds `X-Request-ID` so logs and responses can be correlated.
- Frontend static serving is supported via `SERVE_STATIC` to enable single-container deployments.
- OpenAPI export + Orval client generation keeps backend and frontend in sync.

## Production Deployment

1. Build the frontend if you want the backend to serve static assets: `make frontend-build`
2. Set `ENV=prod` and configure `JWT_SECRET`, `DATABASE_URL`, and `CORS_ORIGINS`
3. Set `SERVE_STATIC=false` if you are hosting the frontend separately
4. Set `ENABLE_DOCS=false` to disable Swagger UI and `JSON_LOGS=true` for structured logging

Build and run the production image:

```bash
docker build -t app .
docker run -p 3000:3000 -e JWT_SECRET=your-secret -e ENV=prod app
```

## License

MIT
