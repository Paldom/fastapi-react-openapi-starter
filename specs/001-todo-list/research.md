# Research: Todo List Feature

**Date**: 2025-12-27
**Branch**: `001-todo-list`

## Overview

This document captures research findings for implementing the Todo List feature. Since the project has a well-established technical stack and patterns, the focus is on aligning with existing conventions and identifying best practices.

## Research Areas

### 1. Backend Feature Structure

**Decision**: Follow existing `features/<name>/` pattern with repository + service layers

**Rationale**:
- The users feature demonstrates the established pattern: `router.py`, `service.py`, `schemas.py`, `repository.py`
- Repository pattern separates database concerns from business logic
- Service layer handles business rules and coordinates operations
- Router layer handles HTTP concerns and dependency injection
- This pattern provides clear separation of concerns and testability

**Alternatives Considered**:
- Direct database access in router: Rejected - violates separation of concerns, harder to test
- Single file per feature: Rejected - existing pattern already established, maintains consistency

### 2. SQLAlchemy Model Pattern

**Decision**: Use mapped columns with UUID primary key, foreign key to users, and timestamp columns

**Rationale**:
- Existing User model demonstrates the pattern: `UUID(as_uuid=True)` for ID
- `DateTime(timezone=True)` with `server_default=func.now()` for timestamps
- `onupdate=func.now()` for automatic updated_at tracking
- Foreign key relationship to User model for ownership

**Alternatives Considered**:
- Integer auto-increment IDs: Rejected - project uses UUIDs consistently
- Application-managed timestamps: Rejected - database defaults are more reliable

### 3. Pydantic Schema Pattern

**Decision**: Use `BaseModel` with `ConfigDict(from_attributes=True)` for ORM integration

**Rationale**:
- UserRead demonstrates the pattern for converting SQLAlchemy models to Pydantic
- Separate schemas for Create (input) and Read (output) operations
- Field validators for constraints (e.g., `Field(min_length=1, max_length=500)` for description)
- Page schema for list responses with total, limit, offset

**Alternatives Considered**:
- Single schema for all operations: Rejected - violates input/output separation principle

### 4. Frontend Hooks Pattern

**Decision**: Use Orval-generated hooks wrapped in custom hooks for additional logic

**Rationale**:
- `use-users.ts` shows the pattern: wrap generated hooks, add query invalidation
- TanStack Query handles caching, refetching, and loading states
- Custom hooks can add business logic (e.g., optimistic updates)

**Alternatives Considered**:
- Direct use of generated hooks: Viable but less flexible for custom logic
- Manual fetch calls: Rejected - loses TanStack Query benefits

### 5. Frontend Component Pattern

**Decision**: Feature-based structure with components, hooks, and pages directories

**Rationale**:
- `UsersList.tsx` demonstrates the pattern: use custom hooks, handle loading/error states
- i18next for internationalization
- Tailwind CSS for styling with shared UI components

**Alternatives Considered**:
- Global components folder: Rejected - feature-based organization is more scalable

### 6. Authentication Integration

**Decision**: Use existing `get_current_user` dependency for protected endpoints

**Rationale**:
- Router pattern shows `dependencies=[Depends(get_current_user)]` for auth-required routes
- Returns current user for ownership validation
- Todo CRUD operations require authentication per spec (todos are private to each user)

**Alternatives Considered**:
- Custom auth decorator: Rejected - existing pattern works well

### 7. Pagination Pattern

**Decision**: Use offset/limit pagination with count query

**Rationale**:
- Existing UsersPage schema shows the pattern: items, total, limit, offset
- Repository `list()` method accepts limit/offset parameters
- Router uses Query parameters with validation (`ge=1, le=1000`)

**Alternatives Considered**:
- Cursor-based pagination: More scalable but overkill for todo list scope (100 items/user)
- No pagination: Rejected - spec requires handling 100+ todos per user

### 8. Delete Confirmation (Frontend)

**Decision**: Implement confirmation dialog component

**Rationale**:
- Spec FR-010 requires confirmation prompt before permanent deletion
- Use Radix UI dialog primitive for accessibility
- Handle cancel/confirm actions in component state

**Alternatives Considered**:
- Browser confirm(): Rejected - poor UX, not customizable
- Soft delete: Not required by spec, adds complexity

### 9. Optimistic Updates

**Decision**: Use TanStack Query optimistic updates for toggle completion

**Rationale**:
- FR-006 requires immediate visual feedback for all operations
- Toggle completion is high-frequency action where optimistic updates improve UX
- TanStack Query's `onMutate`/`onError`/`onSettled` pattern handles rollback

**Alternatives Considered**:
- Server-side only updates: Slower perceived performance
- Local state sync: More complex, TanStack Query handles this natively

### 10. Empty State Handling

**Decision**: Dedicated EmptyState component with call-to-action

**Rationale**:
- Spec FR-009 requires empty state message when no todos exist
- Encourage user engagement with clear prompt to create first todo
- Consistent with UsersList empty state pattern

**Alternatives Considered**:
- Inline message: Works but dedicated component is more reusable

## Key Decisions Summary

| Area | Decision |
|------|----------|
| Backend structure | Repository + Service + Router pattern |
| Model IDs | UUID with `as_uuid=True` |
| Timestamps | Database-managed with `server_default` |
| Schemas | Separate Create/Read/Update schemas |
| Frontend state | TanStack Query with Orval-generated hooks |
| Forms | React Hook Form + Zod validation |
| Auth | Existing `get_current_user` dependency |
| Pagination | Offset/limit with total count |
| Delete UX | Confirmation dialog (Radix UI) |
| Toggle UX | Optimistic updates |

## No Unresolved Items

All technical decisions are aligned with existing codebase patterns. No NEEDS CLARIFICATION items remain.
