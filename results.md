# Testing & Coverage - Results

## What I changed

* Added backend task tests for persistence across sessions plus list pagination and limit validation.
* Added TasksPage tests for API-provided ordering and trimmed input submission.
* Added a ToDo list verification plan at `specs/001-todo-list/verification.md`.

## Commands I ran (and results)

* `make test`
  * **Result:** Skipped (18 skipped; Postgres not available).
* `npm run test:coverage` (in `frontend`)
  * **Result:** Failed (EPERM writing Vite temp file under shared `node_modules`).
* `npm run test:mutation` (in `frontend`)
  * **Result:** Failed (`stryker` not found).

## Risks / Follow-ups

* Backend tests require a running Postgres instance (`make dev-db` or `DATABASE_URL`).
* Frontend coverage/mutation need writable Vite temp output and installed Node dependencies.
