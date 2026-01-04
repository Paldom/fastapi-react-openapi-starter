# Verification Plan - ToDo List

## Automated coverage

- Backend: task create/list order, completion update, delete, empty rejection, persistence, pagination, and not-found errors.
- Frontend: empty state + validation, add/complete/delete flow, list ordering, trimmed input submission, and error states.

## Manual repro steps (UI)

*Note: The frontend defaults to API mocks in development. To hit the live API, set the environment variable `VITE_ENABLE_MOCKS=false` when starting the frontend (e.g., `VITE_ENABLE_MOCKS=false npm run dev`).*

1. Start Postgres: `make dev-db`.
2. Run migrations: `make migrate-up`.
3. Start API: `make dev-api`.
4. Start frontend: `cd frontend && npm run dev`.
5. Open the frontend URL (typically `http://localhost:5173`).
6. Create a task named "Buy groceries" and confirm it appears in the list.
7. Create multiple tasks and confirm they appear in the order added.
8. Mark "Walk the dog" as complete and confirm it is visually struck through.
9. Delete "Call mom" and confirm it is removed.

## Edge cases & failure modes

- Try submitting an empty or whitespace-only task and confirm the inline error message appears.
- Create 100+ tasks (scripted or repeated) and confirm list loading remains responsive.
- Stop the API and retry load/create/update/delete to confirm error alerts appear and are dismissible.
