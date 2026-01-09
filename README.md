# fastapi-react-openapi-starter

FastAPI + React starter with OpenAPI-driven development, comprehensive tooling, and production-ready patterns.

## Features

- **Backend**: FastAPI with async SQLAlchemy, JWT auth, rate limiting, structured logging
- **Frontend**: React 19 + Vite, TanStack Query, Zustand, Tailwind CSS, i18n
- **Contract-First**: OpenAPI spec as source of truth, auto-generated TypeScript client
- **Quality Gates**: Pre-commit hooks, strict typing (Mypy/TypeScript), security scanning (Bandit)
- **Testing**: Pytest (backend), Vitest + MSW (frontend), mutation testing (Stryker)
- **CI/CD**: GitHub Actions with lint, typecheck, security, test, and OpenAPI drift detection

## Todo List Feature

### What changed + why

- Added a `todos` table + migration to persist per-user tasks with required, 500-character max descriptions.
- Added authenticated `/api/todos` endpoints with pagination so clients can create, list, update, and delete todos.
- Added a `/todos` UI with create, complete, edit, and delete flows to deliver the requested task tracking feature.

## Prerequisites

- Python 3.12+
- Node.js 24+
- Docker & Docker Compose

## Quick Start

### 1. Clone and configure

```bash
git clone <repo-url>
cd fastapi-react-openapi-starter
cp .env.example .env
```

### 2. Start the database

```bash
make dev-db
```

### 3. Run the backend

```bash
# Install dependencies
pip install -e "backend[dev]"

# Run migrations
make migrate-up

# Start API server
make dev-api
```

The API is available at http://localhost:3000 with docs at http://localhost:3000/api/docs

### 4. Run the frontend

```bash
cd frontend
cp .env.example .env
# Then edit .env to set VITE_ENABLE_MOCKS=false and VITE_API_BASE_URL=http://localhost:3000/api
npm ci
npm run dev
```

The frontend runs at http://localhost:5173

## Verify Todo List

Make sure the frontend is pointing at the real API (set `VITE_ENABLE_MOCKS=false` and
`VITE_API_BASE_URL=http://localhost:3000/api` in `frontend/.env`) before verifying the flows below.

1. In the UI, open `/users`, create a user, and sign in (stores a token in localStorage).
2. Open `/todos`, add a few tasks, then toggle completion, edit, and delete to verify the flows.

Optional API check:

```bash
# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"todo@example.com","password":"SuperSecret123"}'

# Get a token
curl -X POST http://localhost:3000/api/auth/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=todo@example.com&password=SuperSecret123"

# Use the access_token from the response
curl -X POST http://localhost:3000/api/todos \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"description":"First task"}'
```

## Migration Notes

- New migration: `backend/alembic/versions/0002_add_todos.py` (creates `todos` table, indexes, and description constraints).
- Run `make migrate-up` after pulling to apply the new table.

## Docker Development

Run everything with Docker Compose:

```bash
# Backend + Database only
docker compose up --build api db

# Full stack including frontend
docker compose --profile dev up --build
```

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              Client                                      │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         Frontend (React + Vite)                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │   Pages     │  │  Components │  │ TanStack    │  │   Zustand   │    │
│  │  (Router)   │  │  (shadcn)   │  │   Query     │  │   (State)   │    │
│  └─────────────┘  └─────────────┘  └──────┬──────┘  └─────────────┘    │
│                                           │                              │
│  ┌────────────────────────────────────────┴────────────────────────┐    │
│  │              Generated API Client (Orval from OpenAPI)           │    │
│  └──────────────────────────────────┬───────────────────────────────┘    │
└─────────────────────────────────────┼───────────────────────────────────┘
                                      │ HTTP/REST
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         Backend (FastAPI)                                │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │  Middleware: CORS │ Rate Limiting │ Request ID │ Error Handler   │    │
│  └─────────────────────────────────────────────────────────────────┘    │
│                                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                      │
│  │   /health   │  │   /auth     │  │   /users    │   Feature Routers   │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘                      │
│         │                │                │                              │
│         ▼                ▼                ▼                              │
│  ┌─────────────────────────────────────────────────────────────────┐    │
│  │                        Services (Business Logic)                 │    │
│  └─────────────────────────────────┬───────────────────────────────┘    │
│                                    │                                     │
│  ┌─────────────────────────────────┴───────────────────────────────┐    │
│  │                    Repositories (Data Access)                    │    │
│  └─────────────────────────────────┬───────────────────────────────┘    │
└─────────────────────────────────────┼───────────────────────────────────┘
                                      │ SQLAlchemy (async)
                                      ▼
                         ┌─────────────────────────┐
                         │    PostgreSQL Database   │
                         └─────────────────────────┘

                    ┌─────────────────────────────────┐
                    │      OpenAPI Spec (Contract)     │
                    │  ┌───────────┐  ┌────────────┐  │
                    │  │  Backend  │→ │  Frontend  │  │
                    │  │  exports  │  │  generates │  │
                    │  └───────────┘  └────────────┘  │
                    └─────────────────────────────────┘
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
├── .github/workflows/        # CI pipelines
├── Makefile                  # Development commands
└── docker-compose.yml        # Local development services
```

## Development Workflow

### Backend

```bash
make lint        # Check formatting and lint
make format      # Auto-fix formatting
make typecheck   # Run Mypy
make security    # Run Bandit security scan
make test        # Run tests
```

### Frontend

```bash
cd frontend
npm run lint           # ESLint
npm run typecheck      # TypeScript check
npm run test           # Vitest
npm run test:coverage  # With coverage
npm run storybook      # Component library
```

### Contract-First Development

1. Modify backend endpoints
2. Export OpenAPI: `make openapi-export`
3. Regenerate frontend client: `cd frontend && npm run api:gen`
4. Commit the updated `openapi/openapi.json`

CI will fail if the OpenAPI spec is out of sync.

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
| `/api/todos` | GET | Yes | List todos (limit/offset) |
| `/api/todos` | POST | Yes | Create todo |
| `/api/todos/{id}` | GET | Yes | Get todo by ID |
| `/api/todos/{id}` | PATCH | Yes | Update todo (description or completion) |
| `/api/todos/{id}` | DELETE | Yes | Delete todo |

## Todo API Notes

- All `/api/todos` endpoints require a bearer token from `/api/auth/token`.
- `GET /api/todos` supports `limit` (1-100, default 100) and `offset` (default 0); results are ordered by `created_at` descending.
- `description` is trimmed, required, and capped at 500 characters; invalid payloads return 422.
- Ownership is enforced: other users' todos return 403 (`todo_forbidden`); missing IDs return 404 (`todo_not_found`).

## Production Deployment

1. Set `ENV=prod` and configure `JWT_SECRET` (required)
2. Configure `CORS_ORIGINS` for your domain
3. Set `SERVE_STATIC=true` to serve frontend from backend
4. Set `ENABLE_DOCS=false` to disable Swagger UI
5. Use `JSON_LOGS=true` for structured logging

Build production image:

```bash
docker build -t app .
docker run -p 3000:3000 -e JWT_SECRET=your-secret -e ENV=prod app
```

## License

MIT
