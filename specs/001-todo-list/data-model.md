# Data Model: Todo List Feature

**Date**: 2025-12-27
**Branch**: `001-todo-list`

## Entities

### Todo

Primary entity representing a single task item.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | Primary key, auto-generated | Unique identifier |
| user_id | UUID | Foreign key → users.id, NOT NULL, indexed | Owner of the todo |
| description | String(500) | NOT NULL, min 1 char, max 500 chars | Task description |
| is_completed | Boolean | NOT NULL, default: false | Completion status |
| created_at | DateTime(tz) | NOT NULL, server default now() | Creation timestamp |
| updated_at | DateTime(tz) | NOT NULL, server default now(), onupdate now() | Last update timestamp |

#### Indexes

- `ix_todos_user_id`: Index on `user_id` for efficient filtering by owner
- `ix_todos_user_id_created_at`: Composite index for sorted listing per user

#### Relationships

- **User** (Many-to-One): Each todo belongs to exactly one user
  - Foreign key: `todos.user_id` → `users.id`
  - On delete: CASCADE (when user is deleted, their todos are deleted)

## Validation Rules

### Description Field

| Rule | Constraint | Error Message |
|------|------------|---------------|
| Required | NOT NULL, min_length=1 | "Description is required" |
| Max length | max_length=500 | "Description must be 500 characters or less" |
| Trimming | Strip leading/trailing whitespace | N/A (automatic) |
| Empty check | After trimming, length >= 1 | "Description cannot be empty" |

### Ownership

| Rule | Constraint | Error Message |
|------|------------|---------------|
| Required | user_id NOT NULL | "Todo must have an owner" |
| Valid user | FK constraint | "User not found" |
| Access control | user_id must match current_user.id | "Not authorized" (403) |

## State Transitions

### Completion Status

```
┌──────────────┐                    ┌──────────────┐
│   pending    │  ──toggle()──>     │  completed   │
│ is_completed │                    │ is_completed │
│   = false    │  <──toggle()──     │   = true     │
└──────────────┘                    └──────────────┘
```

**Triggers**:
- User clicks checkbox/toggle button
- API: PATCH /api/todos/{id} with `is_completed` field

**Side Effects**:
- `updated_at` timestamp is automatically updated

## Database Schema (SQL)

```sql
CREATE TABLE todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    description VARCHAR(500) NOT NULL,
    is_completed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX ix_todos_user_id ON todos(user_id);
CREATE INDEX ix_todos_user_id_created_at ON todos(user_id, created_at DESC);

-- Trigger for updated_at (handled by SQLAlchemy in implementation)
```

## Pydantic Schemas

### TodoCreate (Input)

```python
class TodoCreate(BaseModel):
    description: str = Field(min_length=1, max_length=500)
```

### TodoUpdate (Input)

```python
class TodoUpdate(BaseModel):
    description: str | None = Field(default=None, min_length=1, max_length=500)
    is_completed: bool | None = None
```

### TodoRead (Output)

```python
class TodoRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID
    description: str
    is_completed: bool
    created_at: datetime
    updated_at: datetime
```

### TodosPage (Output)

```python
class TodosPage(BaseModel):
    items: list[TodoRead]
    total: int
    limit: int
    offset: int
```

## Frontend Types (TypeScript)

Generated via Orval from OpenAPI spec. Expected types:

```typescript
interface Todo {
  id: string;           // UUID
  user_id: string;      // UUID
  description: string;
  is_completed: boolean;
  created_at: string;   // ISO 8601
  updated_at: string;   // ISO 8601
}

interface TodoCreate {
  description: string;
}

interface TodoUpdate {
  description?: string;
  is_completed?: boolean;
}

interface TodosPage {
  items: Todo[];
  total: number;
  limit: number;
  offset: number;
}
```

## Data Flow

```
[User Input]
    ↓ validation (Zod/React Hook Form)
[Frontend API Call]
    ↓ HTTP request
[FastAPI Router]
    ↓ Pydantic validation
[Service Layer]
    ↓ business logic, ownership check
[Repository Layer]
    ↓ SQLAlchemy operations
[PostgreSQL]
    ↓ constraints, triggers
[Response]
    ↓ Pydantic serialization
[Frontend State]
    ↓ TanStack Query cache
[UI Render]
```
