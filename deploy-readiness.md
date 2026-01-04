# Deploy Readiness - ToDo List

## Local CI Parity Notes
- backend-ci (GitHub Actions): runs lint, typecheck, security scan, DB migration, tests, and OpenAPI export diff against `openapi/openapi.json`.
- Local parity for backend:
  - `make lint`, `make typecheck`, `make security`, `make test` (requires DB), `make migrate-up`
  - `make openapi-export` and `git diff --exit-code openapi`
- frontend-ci (GitHub Actions): runs `npm ci`, installs Playwright browsers, then typecheck, lint, test:coverage, build, and a separate mutation test job.
- Local parity for frontend:
  - `make frontend-lint`, `make frontend-typecheck`, `make frontend-test`
  - `cd frontend && npx playwright install --with-deps chromium`
  - `cd frontend && npm run build`
  - `cd frontend && npm run test:mutation`

## Release Checklist
- Confirm a DB backup/snapshot is taken and retention window is documented.
- Validate environment configuration: `DATABASE_URL`, `CORS_ORIGINS`, `SERVE_STATIC`, `ENABLE_DOCS`, `JWT_SECRET`.
- Apply migrations in the target environment: `make migrate-up`.
- Export OpenAPI and confirm no drift: `make openapi-export` and `git diff --exit-code openapi`.
- Ensure CI pipelines are green: `backend-ci`, `frontend-ci`.
- Deploy backend (port 3000, base path `/api`) and frontend build as appropriate.
- Run smoke tests (see below) and confirm health endpoints are stable.

## Rollout Plan
- Deploy backend service, then frontend assets, and keep traffic on the previous release until health checks pass.
- Run smoke tests (API + UI) and validate logs/metrics for errors or latency spikes.
- Gradually increase traffic to the new release and monitor for 15-30 minutes.
- Record deployment timestamp, version/tag, and any incidents.

## Versioning and Release Notes
- Confirm the release version/tag and verify it matches the deploy artifact (image tag or commit SHA).
- Update release notes (or CHANGELOG) with the user-facing summary aligned to the ToDo list spec.

## Rollback Plan
- Trigger criteria: failed smoke tests, elevated 5xx rates, migration errors, or sustained latency regression.
- Steps:
  1) Stop traffic to the new release and redeploy the previous image/commit.
  2) Restore the DB from the pre-release backup if data integrity is at risk.
  3) If a safe downgrade exists, run `alembic downgrade <previous_revision>` in the backend.
  4) Re-run smoke tests and health checks.
  5) Document the incident and share findings.

## Observability and Smoke Tests
- Health endpoints:
  - `GET /api/health/live`
  - `GET /api/health/ready`
- API smoke tests (OpenAPI paths with `/api` base):
  - Create task: `POST /api/tasks` with `{ "description": "Buy groceries" }`
  - List tasks: `GET /api/tasks` (verify order and persistence)
  - Mark complete: `PATCH /api/tasks/{task_id}` with `{ "completed": true }`
  - Delete task: `DELETE /api/tasks/{task_id}`
  - Edge case: empty task rejected with validation error
- UI smoke tests:
  - Add, complete, and delete tasks from the list.
  - Refresh to confirm tasks persist across sessions.
- Observability checks:
  - Review application logs for errors/exceptions.
  - Verify DB connectivity and query latency; watch for timeouts.
