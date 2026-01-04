# fastapi-react-openapi-starter

FastAPI + React starter with OpenAPI-driven development, comprehensive tooling, and production-ready patterns.

## Features

- **Backend**: FastAPI with async SQLAlchemy, JWT auth, rate limiting, structured logging
- **Frontend**: React 19 + Vite, TanStack Query, Zustand, Tailwind CSS, i18n
- **Contract-First**: OpenAPI spec as source of truth, auto-generated TypeScript client
- **Quality Gates**: Pre-commit hooks, strict typing (Mypy/TypeScript), security scanning (Bandit)
- **Testing**: Pytest (backend), Vitest + MSW (frontend), mutation testing (Stryker)
- **CI/CD**: GitHub Actions with lint, typecheck, security, test, and OpenAPI drift detection
- **ToDo List**: A fully functional example application showcasing create, read, update (mark complete), and delete (CRUD) operations for tasks, demonstrating both backend and frontend integration.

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
# Note: This will apply all pending migrations, including those for new features like the ToDo list.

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

### 5. Verify the ToDo List Feature

After the frontend starts, navigate to `http://localhost:5173`. You should see the application running. Look for the "ToDo List" section, where you can:

*   Add new tasks by typing into the input field and pressing Enter or clicking "Add Task".
*   Mark tasks as complete by clicking the checkbox next to them.
*   Delete tasks by clicking the delete icon (e.g., trash can) next to the task.

This confirms the basic CRUD functionality of the ToDo list is working.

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
| `/api/tasks` | GET | No | List tasks |
| `/api/tasks` | POST | No | Create a new task |
| `/api/tasks/{task_id}` | PATCH | No | Update a task (e.g., mark as complete) |
| `/api/tasks/{task_id}` | DELETE | No | Delete a task |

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

## What Changed + Why

This update introduces a comprehensive ToDo list feature, serving as a practical example of full-stack integration within the FastAPI-React-OpenAPI starter. It demonstrates:

*   **Backend CRUD Operations**: Implementation of create, read, update (mark complete), and delete functionalities for tasks using FastAPI, SQLAlchemy, and a clean service/repository pattern.
*   **Frontend Interaction**: Integration with the backend API from the React frontend, utilizing TanStack Query for data fetching and state management, showcasing effective client-server communication.
*   **OpenAPI-Driven Development**: Reinforces the contract-first approach, where the OpenAPI specification drives both backend API implementation and frontend client generation.

This feature provides a tangible use case for many of the starter's core technologies and patterns, offering a clear guide for developers looking to build similar functionalities.
