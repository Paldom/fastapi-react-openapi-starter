# fastapi-react-openapi-starter

FastAPI + React starter with OpenAPI-driven development, comprehensive tooling, and production-ready patterns.

## Features

- **Backend**: FastAPI with async SQLAlchemy, JWT auth, rate limiting, structured logging
- **Frontend**: React 19 + Vite, TanStack Query, Zustand, Tailwind CSS, i18n
- **Contract-First**: OpenAPI spec as source of truth, auto-generated TypeScript client
- **Quality Gates**: Pre-commit hooks, strict typing (Mypy/TypeScript), security scanning (Bandit)
- **Testing**: Pytest (backend), Vitest + MSW (frontend), mutation testing (Stryker)
- **CI/CD**: GitHub Actions with lint, typecheck, security, test, and OpenAPI drift detection
- **Todos**: `/todos` UI with local storage when `VITE_TODO_DATA_SOURCE=local` until the API contract exists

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
npm ci
npm run dev
```

The frontend runs at http://localhost:5173

## Todo List Feature

The `/todos` route is implemented in the frontend (no `/api/todos` endpoints in `openapi/openapi.json` yet). Data comes from a repository that can target:

- `local`: Uses browser `localStorage` (key: `todos-v1`) with `{ id, description, completed, createdAt }` records in creation order.
- `api`: Placeholder until `/todos` endpoints exist in `openapi/openapi.json`. The list query fails and shows the error banner; add/edit failures surface inline.

The app defaults to `api` mode unless `VITE_TODO_DATA_SOURCE=local` is set, so add it to your frontend environment (for example `frontend/.env`) until the Todo API contract is defined. For Docker Compose dev, `frontend/.env` is mounted into the container, or you can add it to the `frontend` service environment.

### Verify Todo Flow

1. Set `VITE_TODO_DATA_SOURCE=local` in `frontend/.env` (or export it in your shell).
2. Start the frontend: `cd frontend && npm run dev`
3. Open http://localhost:5173/todos
4. Add a task, edit its description, toggle completion, and delete (confirmation required).
5. Refresh to confirm persistence and that completion toggles keep creation order.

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
| `/api/users/{user_id}` | GET | Yes | Get user by ID |

## API Notes

- API base path is `/api`; OpenAPI currently includes `/health`, `/auth`, and `/users`.
- `/todos` endpoints are not yet in the contract, so `VITE_TODO_DATA_SOURCE=api` will reject requests. Keep `VITE_TODO_DATA_SOURCE=local` until the API is defined.

## Migration Notes

- No database migrations for todos. The feature stores data in browser `localStorage` under `todos-v1`.
- To reset local todo data, remove the `todos-v1` entry in browser storage (or set it to `[]` if you hit the error banner on load due to invalid JSON).

## What Changed + Why

- Added a Todos page at `/todos` with inline add/edit, completion toggles, delete confirmation, and loading/empty/error states to match the UI spec.
- Data source is controlled by `VITE_TODO_DATA_SOURCE`; `local` uses browser storage and preserves creation order because `/todos` endpoints are not yet defined in OpenAPI.
- Validation trims input, requires a description, and enforces the 500 character limit with inline errors.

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
