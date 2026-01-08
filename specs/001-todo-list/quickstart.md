# Quickstart: Todo List Feature

**Date**: 2025-12-27
**Branch**: `001-todo-list`

## Prerequisites

- Python 3.12+
- Node.js 20+
- PostgreSQL 15+
- Docker (optional, for database)

## Quick Start

### 1. Start Database

```bash
# Using Docker (recommended)
make dev-db

# Or use existing PostgreSQL instance:
# Set DATABASE_URL in backend/.env
```

### 2. Run Migrations

```bash
cd backend
make migrate-up
```

### 3. Start Backend

```bash
cd backend
make dev
# API available at http://localhost:8000
```

### 4. Start Frontend

```bash
cd frontend
npm install
npm run dev
# App available at http://localhost:5173
```

### 5. Generate API Client (after backend changes)

```bash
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

### Create a Todo

```bash
curl -X POST http://localhost:8000/api/todos \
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
curl http://localhost:8000/api/todos?limit=10&offset=0 \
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
curl -X PATCH http://localhost:8000/api/todos/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"is_completed": true}'
```

### Delete a Todo

```bash
curl -X DELETE http://localhost:8000/api/todos/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer <token>"
# Returns 204 No Content
```

## Running Tests

### Backend

```bash
cd backend
make test              # Run all tests
make test:cov          # Run with coverage
pytest tests/test_todos.py -v  # Run todo tests only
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
