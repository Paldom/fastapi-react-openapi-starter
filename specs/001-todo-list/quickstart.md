# Quickstart: Todo List Feature

**Date**: 2025-12-27
**Branch**: `001-todo-list`

## Prerequisites

- Python 3.12+
- Node.js 24+
- PostgreSQL 16+
- Docker (optional, for database)

## Quick Start

### 1. Start Database

```bash
# Using Docker (recommended)
make dev-db

# Or use existing PostgreSQL instance:
# Run with DATABASE_URL set, for example:
# DATABASE_URL=postgresql+asyncpg://user:pass@localhost:5432/app make migrate-up
```

### 2. Install Backend Dependencies

```bash
pip install -e "backend[dev]"
```

### 3. Run Migrations

```bash
make migrate-up
```

### 4. Start Backend

```bash
make dev-api
# API available at http://localhost:3000
# Docs at http://localhost:3000/api/docs
```

### 5. Start Frontend

```bash
cd frontend
# For real API calls, set VITE_ENABLE_MOCKS=false and VITE_API_BASE_URL=http://localhost:3000/api
cp .env.example .env
# Then edit .env to disable mocks and point at the backend
npm ci
npm run dev
# App available at http://localhost:5173
```

### 6. Generate API Client (after backend changes)

```bash
make openapi-export
cd frontend
npm run api:gen
```

## API Endpoints Overview

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/todos | List user's todos (paginated) | Required |
| POST | /api/todos | Create a new todo | Required |
| GET | /api/todos/{id} | Get a specific todo | Required |
| PATCH | /api/todos/{id} | Update a todo | Required |
| DELETE | /api/todos/{id} | Delete a todo | Required |

## Example API Usage

### Authenticate (required for /api/todos)

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"todo@example.com","password":"SuperSecret123"}'

curl -X POST http://localhost:3000/api/auth/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=todo@example.com&password=SuperSecret123"
```

### Create a Todo

```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"description": "Buy groceries"}'
```

Response:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "user_id": "123e4567-e89b-12d3-a456-426614174000",
  "description": "Buy groceries",
  "is_completed": false,
  "created_at": "2025-12-27T10:00:00Z",
  "updated_at": "2025-12-27T10:00:00Z"
}
```

### List Todos

```bash
curl http://localhost:3000/api/todos?limit=10&offset=0 \
  -H "Authorization: Bearer <token>"
```

Response:
```json
{
  "items": [...],
  "total": 25,
  "limit": 10,
  "offset": 0
}
```

### Toggle Completion

```bash
curl -X PATCH http://localhost:3000/api/todos/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"is_completed": true}'
```

### Delete a Todo

```bash
curl -X DELETE http://localhost:3000/api/todos/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer <token>"
# Returns 204 No Content
```

## Running Tests

### Backend

```bash
make test              # Run all backend tests (DB required)
pytest backend/tests/test_todos.py -v  # Run todo tests only
```

### Frontend

```bash
cd frontend
npm run test           # Run unit tests
npm run test:coverage  # Run with coverage
npm run test:ui        # Open Vitest UI
```

## Key Files

### Backend
- `backend/src/fastapi_react_openapi_starter/db/models/todo.py` - SQLAlchemy model
- `backend/src/fastapi_react_openapi_starter/features/todos/` - Feature module
  - `router.py` - API endpoints
  - `service.py` - Business logic
  - `schemas.py` - Pydantic schemas
  - `repository.py` - Database operations
- `backend/alembic/versions/0002_add_todos.py` - Migration
- `backend/tests/test_todos.py` - API tests

### Frontend
- `frontend/src/features/todos/` - Feature module
  - `components/` - React components
  - `hooks/use-todos.ts` - TanStack Query hooks
  - `pages/TodosPage.tsx` - Main page
- `frontend/src/shared/api/generated/todos/` - Generated API client

## Feature Checklist

- [ ] Create todo with description
- [ ] View list of todos (paginated)
- [ ] Mark todo as complete/incomplete
- [ ] Edit todo description
- [ ] Delete todo with confirmation
- [ ] Empty state when no todos
- [ ] Validation for empty/long descriptions
- [ ] Visual distinction for completed todos
- [ ] Error handling for network issues
