# Tasks: Todo List

**Input**: Design documents from `/specs/001-todo-list/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Not explicitly requested in specification. Tests excluded.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Backend**: `backend/src/fastapi_react_openapi_starter/`
- **Frontend**: `frontend/src/`
- **Tests (Backend)**: `backend/tests/`
- **Tests (Frontend)**: `frontend/src/**/*.test.{ts,tsx}`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Backend feature structure and database migration

- [ ] T001 Create todos feature directory structure at backend/src/fastapi_react_openapi_starter/features/todos/
- [ ] T002 [P] Create `__init__.py` in backend/src/fastapi_react_openapi_starter/features/todos/__init__.py
- [ ] T003 Create Todo SQLAlchemy model in backend/src/fastapi_react_openapi_starter/db/models/todo.py
- [ ] T004 Register Todo model in backend/src/fastapi_react_openapi_starter/db/models/__init__.py
- [ ] T005 Create Alembic migration for todos table in backend/alembic/versions/0002_add_todos.py
- [ ] T006 Run migration to create todos table with `make migrate-up`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core backend infrastructure that MUST be complete before ANY user story can be implemented

**WARNING**: No user story work can begin until this phase is complete

- [ ] T007 Create Pydantic schemas (TodoCreate, TodoUpdate, TodoRead, TodosPage) in backend/src/fastapi_react_openapi_starter/features/todos/schemas.py
- [ ] T008 Create TodoRepository class in backend/src/fastapi_react_openapi_starter/features/todos/repository.py
- [ ] T009 Create TodoService class in backend/src/fastapi_react_openapi_starter/features/todos/service.py
- [ ] T010 Create todos router with dependency injection in backend/src/fastapi_react_openapi_starter/features/todos/router.py
- [ ] T011 Register todos router in backend/src/fastapi_react_openapi_starter/api/router.py
- [ ] T012 Export OpenAPI spec and regenerate frontend API client with `npm run api:gen`
- [ ] T013 Create use-todos.ts hooks file in frontend/src/features/todos/hooks/use-todos.ts
- [ ] T014 Create TodosPage component shell in frontend/src/features/todos/pages/TodosPage.tsx
- [ ] T015 Add /todos route to frontend router in frontend/src/app/router/routes.tsx
- [ ] T016 Add todos translations to frontend/src/i18n/en/translation.json

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Create and View Todos (Priority: P1) MVP

**Goal**: Users can create todo items and view their list of todos

**Independent Test**: Create several todo items and verify they appear in a list view

### Implementation for User Story 1

- [ ] T017 [US1] Implement `create_todo` method in TodoRepository (add todo to DB) in backend/src/fastapi_react_openapi_starter/features/todos/repository.py
- [ ] T018 [US1] Implement `list_todos` method in TodoRepository (get user's todos with pagination) in backend/src/fastapi_react_openapi_starter/features/todos/repository.py
- [ ] T019 [US1] Implement `count_todos` method in TodoRepository in backend/src/fastapi_react_openapi_starter/features/todos/repository.py
- [ ] T020 [US1] Implement `create_todo` service method with user ownership in backend/src/fastapi_react_openapi_starter/features/todos/service.py
- [ ] T021 [US1] Implement `list_todos` service method in backend/src/fastapi_react_openapi_starter/features/todos/service.py
- [ ] T022 [US1] Implement POST /api/todos endpoint (todos_create) in backend/src/fastapi_react_openapi_starter/features/todos/router.py
- [ ] T023 [US1] Implement GET /api/todos endpoint (todos_list) in backend/src/fastapi_react_openapi_starter/features/todos/router.py
- [ ] T024 [US1] Implement useTodosListQuery hook in frontend/src/features/todos/hooks/use-todos.ts
- [ ] T025 [US1] Implement useTodosCreateMutation hook in frontend/src/features/todos/hooks/use-todos.ts
- [ ] T026 [P] [US1] Create TodoForm component with React Hook Form + Zod validation in frontend/src/features/todos/components/TodoForm.tsx
- [ ] T027 [P] [US1] Create TodoItem component (display single todo) in frontend/src/features/todos/components/TodoItem.tsx
- [ ] T028 [P] [US1] Create TodoList component (map over todos) in frontend/src/features/todos/components/TodoList.tsx
- [ ] T029 [P] [US1] Create EmptyState component (FR-009) in frontend/src/features/todos/components/EmptyState.tsx
- [ ] T030 [US1] Integrate TodoForm, TodoList, EmptyState in TodosPage in frontend/src/features/todos/pages/TodosPage.tsx
- [ ] T031 [US1] Add validation error display for empty/long descriptions (FR-007, FR-008) in frontend/src/features/todos/components/TodoForm.tsx

**Checkpoint**: User Story 1 complete - users can create and view todos

---

## Phase 4: User Story 2 - Complete Todos (Priority: P2)

**Goal**: Users can mark todos as complete/incomplete and visually distinguish them

**Independent Test**: Mark a todo as complete and verify visual state changes

### Implementation for User Story 2

- [ ] T032 [US2] Implement `update_todo` method in TodoRepository in backend/src/fastapi_react_openapi_starter/features/todos/repository.py
- [ ] T033 [US2] Implement `get_by_id` method in TodoRepository in backend/src/fastapi_react_openapi_starter/features/todos/repository.py
- [ ] T034 [US2] Implement `update_todo` service method with ownership check in backend/src/fastapi_react_openapi_starter/features/todos/service.py
- [ ] T035 [US2] Implement `get_todo` service method with ownership check in backend/src/fastapi_react_openapi_starter/features/todos/service.py
- [ ] T036 [US2] Implement PATCH /api/todos/{id} endpoint (todos_update) in backend/src/fastapi_react_openapi_starter/features/todos/router.py
- [ ] T037 [US2] Implement GET /api/todos/{id} endpoint (todos_get) in backend/src/fastapi_react_openapi_starter/features/todos/router.py
- [ ] T038 [US2] Regenerate frontend API client with `npm run api:gen`
- [ ] T039 [US2] Implement useTodosUpdateMutation hook with optimistic updates in frontend/src/features/todos/hooks/use-todos.ts
- [ ] T040 [US2] Add toggle completion checkbox/button to TodoItem in frontend/src/features/todos/components/TodoItem.tsx
- [ ] T041 [US2] Add visual distinction for completed todos (strikethrough, opacity) in frontend/src/features/todos/components/TodoItem.tsx

**Checkpoint**: User Story 2 complete - users can toggle todo completion

---

## Phase 5: User Story 3 - Delete Todos (Priority: P3)

**Goal**: Users can delete todos with confirmation dialog

**Independent Test**: Delete a todo and verify it no longer appears in the list

### Implementation for User Story 3

- [ ] T042 [US3] Implement `delete_todo` method in TodoRepository in backend/src/fastapi_react_openapi_starter/features/todos/repository.py
- [ ] T043 [US3] Implement `delete_todo` service method with ownership check in backend/src/fastapi_react_openapi_starter/features/todos/service.py
- [ ] T044 [US3] Implement DELETE /api/todos/{id} endpoint (todos_delete) in backend/src/fastapi_react_openapi_starter/features/todos/router.py
- [ ] T045 [US3] Regenerate frontend API client with `npm run api:gen`
- [ ] T046 [US3] Implement useTodosDeleteMutation hook in frontend/src/features/todos/hooks/use-todos.ts
- [ ] T047 [US3] Create DeleteConfirmDialog component with Radix UI (FR-010) in frontend/src/features/todos/components/DeleteConfirmDialog.tsx
- [ ] T048 [US3] Add delete button to TodoItem that opens confirmation dialog in frontend/src/features/todos/components/TodoItem.tsx
- [ ] T049 [US3] Handle delete confirmation and API call in TodoItem in frontend/src/features/todos/components/TodoItem.tsx

**Checkpoint**: User Story 3 complete - users can delete todos with confirmation

---

## Phase 6: User Story 4 - Edit Todos (Priority: P4)

**Goal**: Users can edit todo descriptions inline

**Independent Test**: Edit a todo's description and verify the change persists

### Implementation for User Story 4

- [ ] T050 [US4] Add inline edit mode state to TodoItem in frontend/src/features/todos/components/TodoItem.tsx
- [ ] T051 [US4] Add edit form with validation to TodoItem in frontend/src/features/todos/components/TodoItem.tsx
- [ ] T052 [US4] Handle save/cancel edit actions in TodoItem in frontend/src/features/todos/components/TodoItem.tsx
- [ ] T053 [US4] Add edit button to TodoItem in frontend/src/features/todos/components/TodoItem.tsx

**Checkpoint**: User Story 4 complete - users can edit todo descriptions

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T054 [P] Add loading states to TodoList and TodoForm in frontend/src/features/todos/
- [ ] T055 [P] Add error handling and retry logic for network failures in frontend/src/features/todos/hooks/use-todos.ts
- [ ] T056 [P] Add navigation link to todos page in app header/nav in frontend/src/app/
- [ ] T057 Run backend linting and type checking with `make lint && make typecheck`
- [ ] T058 Run frontend linting and type checking with `npm run lint && npm run typecheck`
- [ ] T059 Run backend tests with `make test`
- [ ] T060 Run frontend tests with `npm run test`
- [ ] T061 Validate quickstart.md scenarios manually

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - User stories can proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4)
- **Polish (Phase 7)**: Depends on desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Uses update mutation from backend
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Uses delete mutation from backend
- **User Story 4 (P4)**: Depends on US2 completion (reuses update mutation and TodoItem edit state)

### Within Each User Story

- Repository methods before service methods
- Service methods before router endpoints
- Backend complete before frontend hooks
- Frontend hooks before components
- Core components before integration in pages

### Parallel Opportunities

Within each phase, tasks marked [P] can run in parallel:
- **Phase 3 (US1)**: T026, T027, T028, T029 (all component files)
- **Phase 7 (Polish)**: T054, T055, T056 (different concerns)

---

## Parallel Example: User Story 1 Components

```bash
# After T025 (hooks complete), launch all components in parallel:
Task: "Create TodoForm component in frontend/src/features/todos/components/TodoForm.tsx"
Task: "Create TodoItem component in frontend/src/features/todos/components/TodoItem.tsx"
Task: "Create TodoList component in frontend/src/features/todos/components/TodoList.tsx"
Task: "Create EmptyState component in frontend/src/features/todos/components/EmptyState.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T006)
2. Complete Phase 2: Foundational (T007-T016)
3. Complete Phase 3: User Story 1 (T017-T031)
4. **STOP and VALIDATE**: Test create/view todos independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add User Story 4 → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Suggested MVP Scope

**MVP = Phase 1 + Phase 2 + Phase 3 (User Story 1 only)**

This delivers:
- Create new todos
- View list of todos
- Validation for descriptions
- Empty state handling

Total MVP tasks: 31 tasks (T001-T031)

---

## Summary

| Phase | Description | Task Count |
|-------|-------------|------------|
| Phase 1 | Setup | 6 |
| Phase 2 | Foundational | 10 |
| Phase 3 | US1: Create and View | 15 |
| Phase 4 | US2: Complete Todos | 10 |
| Phase 5 | US3: Delete Todos | 8 |
| Phase 6 | US4: Edit Todos | 4 |
| Phase 7 | Polish | 8 |
| **Total** | | **61** |

---

## Notes

- [P] tasks = different files, no dependencies within phase
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- API client regeneration (T012, T038, T045) must happen after backend changes
