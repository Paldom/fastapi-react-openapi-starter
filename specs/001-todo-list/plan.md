# Implementation Plan: Todo List

**Branch**: `001-todo-list` | **Date**: 2025-12-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-todo-list/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement a full-stack Todo List feature allowing authenticated users to create, read, update, delete, and toggle completion of personal todo items. Backend uses FastAPI with SQLAlchemy/PostgreSQL; frontend uses React 19 with TanStack Query and React Hook Form, following existing feature patterns.

## Technical Context

**Language/Version**: Python 3.12+ (backend), TypeScript ~5.9.3 (frontend)
**Primary Dependencies**: FastAPI >=0.110, SQLAlchemy >=2.0, React 19.1, TanStack Query 5.90, React Hook Form 7.63, Zod 4.1
**Storage**: PostgreSQL with asyncpg driver, Alembic migrations
**Testing**: pytest >=8.0 with pytest-asyncio (backend), Vitest 4.0 with Testing Library (frontend)
**Target Platform**: Web application (Linux server backend, modern browsers frontend)
**Project Type**: Web application (backend + frontend monorepo)
**Performance Goals**: List displays within 2 seconds for up to 100 items (SC-002), operations under 5 seconds (SC-001)
**Constraints**: 500 character max for todo descriptions (FR-008), pagination for lists >100 items
**Scale/Scope**: 100+ todos per user, authenticated single-user access (todos private per user)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Pre-Design Status**: ✅ PASS (No violations)

The project constitution (`.specify/memory/constitution.md`) is currently a template without specific principles defined. The following best practices from the existing codebase will be followed:

| Practice | Compliance |
|----------|------------|
| Follow existing feature structure (`features/<name>/{router,service,schemas,repository}`) | ✅ Will follow |
| Use SQLAlchemy models with UUID primary keys | ✅ Will follow |
| Use Pydantic schemas for request/response validation | ✅ Will follow |
| Use async database operations | ✅ Will follow |
| Include unit tests with pytest-asyncio | ✅ Will follow |
| Frontend follows feature-based structure | ✅ Will follow |
| Use TanStack Query for server state | ✅ Will follow |
| Use React Hook Form + Zod for forms | ✅ Will follow |

**Post-Design Status**: ✅ PASS (No violations)

The design artifacts (`research.md`, `data-model.md`, `contracts/todos-openapi.yaml`, `quickstart.md`) confirm alignment with all codebase practices:

| Artifact | Alignment Check |
|----------|----------------|
| data-model.md | ✅ Uses UUID PKs, timestamp columns, FK to users |
| contracts/todos-openapi.yaml | ✅ RESTful API matching existing patterns |
| research.md | ✅ Documents pattern decisions aligned with codebase |
| quickstart.md | ✅ Uses existing tooling (make commands, npm scripts) |

## Project Structure

### Documentation (this feature)

```text
specs/001-todo-list/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
backend/
├── src/fastapi_react_openapi_starter/
│   ├── db/models/
│   │   └── todo.py              # NEW: Todo SQLAlchemy model
│   └── features/
│       └── todos/               # NEW: Todo feature module
│           ├── __init__.py
│           ├── router.py        # API endpoints
│           ├── service.py       # Business logic
│           ├── schemas.py       # Pydantic schemas
│           └── repository.py    # Database operations
├── alembic/versions/
│   └── 0002_add_todos.py        # NEW: Migration for todos table
└── tests/
    └── test_todos.py            # NEW: Todo API tests

frontend/
└── src/
    ├── features/
    │   └── todos/               # NEW: Todo feature module
    │       ├── components/
    │       │   ├── TodoList.tsx
    │       │   ├── TodoItem.tsx
    │       │   ├── TodoForm.tsx
    │       │   ├── DeleteConfirmDialog.tsx
    │       │   └── EmptyState.tsx
    │       ├── hooks/
    │       │   └── use-todos.ts
    │       └── pages/
    │           └── TodosPage.tsx
    └── shared/api/
        └── todos.ts             # NEW: Generated API client (via Orval)
```

**Structure Decision**: Web application structure following existing `features/<name>/` pattern in both backend and frontend. Backend follows the repository pattern with service layer. Frontend uses feature-based organization with hooks for TanStack Query integration.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations identified. Implementation follows existing codebase patterns.
