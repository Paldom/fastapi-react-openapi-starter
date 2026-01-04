# Documentation Updates

This report summarizes the documentation changes made to incorporate the ToDo List feature and improve overall clarity.

## README.md Updates

The `README.md` has been significantly updated to reflect the final implementation of the ToDo List feature and enhance user guidance:

1.  **Enhanced ToDo List Feature Description**: The description under the "Features" section was expanded from "A simple ToDo list application with create, read, update (mark complete), and delete functionality" to a more detailed explanation highlighting its role as a fully functional example showcasing CRUD operations and full-stack integration.
2.  **Migration Notes**: A crucial note was added under the "Quick Start" -> "Run the backend" section, specifically alongside the `make migrate-up` command. This note informs users that running migrations will apply all pending migrations, including those for new features like the ToDo list, ensuring clarity on database setup.
3.  **Explicit Verification Steps**: A new section, "Verify the ToDo List Feature," was introduced after the "Run the frontend" instructions. This section provides clear, step-by-step guidance on how users can immediately verify the functionality of the ToDo list (adding, marking complete, deleting tasks) once the application is running.
4.  **"What Changed + Why" Section**: A new top-level section titled "What Changed + Why" was added to the end of the `README.md`. This section provides a concise explanation of the rationale behind adding the ToDo list feature, emphasizing its demonstration of backend CRUD, frontend interaction with TanStack Query, and adherence to OpenAPI-driven development principles.

## Justification

These updates collectively ensure that the project's documentation is accurate, comprehensive, and user-friendly. They provide clear instructions for new users, highlight the educational value of the ToDo list as an example, and maintain consistency with the project's development philosophy. The changes aim to reduce friction for developers by offering immediate verification steps and a clear understanding of recent architectural additions.

---

## Further Documentation Refinements

### `specs/001-todo-list/verification.md` Update

A note has been added to `specs/001-todo-list/verification.md` under the "Manual repro steps (UI)" section. This note clarifies that the frontend defaults to API mocks in development and instructs users on how to disable these mocks (`VITE_ENABLE_MOCKS=false`) to interact with the live API. This ensures users can accurately verify the full-stack integration of the ToDo List feature.

---

## Deploy Readiness (DevOps)

### Pipeline audit notes

- `backend-ci` provisions Postgres, runs lint/typecheck/security/migrations/tests, and verifies `openapi/openapi.json` is up to date.
- `frontend-ci` runs `npm ci`, installs Playwright, executes typecheck/lint/tests/build, then runs mutation tests in a separate job.
- Local parity aligns with `make ci` plus `make migrate-up` and `make openapi-export` + `git diff --exit-code openapi`; frontend parity also needs Playwright install, `npm run build`, and `npm run test:mutation` which are not covered by `make ci`.
- `pipeline_local` is not defined in repo tooling; recommend mapping it to the local parity steps above.

### Rollback plan

- Redeploy the previous image/commit and cut traffic to the new release.
- Restore the DB from a pre-release backup if data integrity is impacted.
- If a safe downgrade exists, run `alembic downgrade <previous_revision>` in the backend.
- Re-run smoke tests and health checks, then document the incident.

### Verification steps

- Health: `GET /api/health/live`, `GET /api/health/ready`.
- API smoke: `POST /api/tasks`, `GET /api/tasks`, `PATCH /api/tasks/{task_id}`, `DELETE /api/tasks/{task_id}`, and reject empty task input.
- UI smoke: add, complete, and delete tasks; refresh to confirm persistence.

### Commands run

- `ls`
- `ls .sdlc`
- `cat AGENTS.md`
- `cat specs/001-todo-list/specs.md`
- `cat results.md`
- `rg -n "pipeline|ci|workflow|github|actions|gates" README.md Makefile .github -S`
- `sed -n '1,200p' .github/workflows/backend-ci.yml`
- `sed -n '1,200p' .github/workflows/frontend-ci.yml`
- `rg -n "pipeline_local|pipeline" -S .`
- `sed -n '1,220p' Makefile`
- `rg -n "todo|task" openapi/openapi.json`
- `head -n 40 openapi/openapi.json`
- `sed -n '430,640p' openapi/openapi.json`
- `rg -n "health" openapi/openapi.json | head -n 40`

---

## Deploy Readiness Update

### Pipeline audit notes

- Local CI parity and pipeline expectations are documented in `deploy-readiness.md`.
- No additional pipeline inspection was performed during this update.

### Rollback plan

- Cut traffic to the new release and redeploy the previous image/commit.
- Restore the DB from a pre-release backup if data integrity is impacted.
- If a safe downgrade exists, run `alembic downgrade <previous_revision>`.
- Re-run smoke tests and health checks, then document findings.

### Verification steps

- Health: `GET /api/health/live`, `GET /api/health/ready`.
- API smoke: `POST /api/tasks`, `GET /api/tasks`, `PATCH /api/tasks/{task_id}`, `DELETE /api/tasks/{task_id}`, and reject empty task input.
- UI smoke: add, complete, and delete tasks; refresh to confirm persistence.

### Commands run

- `ls`
- `ls .sdlc`
- `cat AGENTS.md`
- `cat ./.sdlc/agents.md`
- `cat specs/001-todo-list/specs.md`
- `cat deploy-readiness.md`
- `cat results.md`
