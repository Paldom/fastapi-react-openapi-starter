# Deploy Readiness Artifacts

## Local CI parity notes

- Backend CI (`.github/workflows/backend-ci.yml`) runs on Python 3.12 with Postgres 16 and executes: format check, lint, typecheck, security scan, migrations, tests, and OpenAPI drift check.
  - Local parity commands (from repo root):
    - `make lint`
    - `make typecheck`
    - `make security`
    - `make test`
    - `make openapi-export` (then `git diff --exit-code openapi`)
  - DB parity: `make dev-db` before running migrations/tests if you are not using Docker Compose.
- Frontend CI (`.github/workflows/frontend-ci.yml`) runs on Node 24 and executes: typecheck, lint, unit tests with coverage, build, then mutation tests.
  - Local parity commands (from `frontend/`):
    - `npm ci`
    - `npm run typecheck`
    - `npm run lint`
    - `npm run test:coverage`
    - `npm run build`
    - `npm run test:mutation`
- Optional GitHub Actions parity via `act`:
  - Backend: `act -W .github/workflows/backend-ci.yml -j backend`
  - Frontend: `act -W .github/workflows/frontend-ci.yml -j build_test`
  - Mutation tests: `act -W .github/workflows/frontend-ci.yml -j mutation_test`

## Release checklist

- Confirm `specs/001-todo-list/spec.md` availability or document any missing spec inputs.
- Backend quality gates: `make lint`, `make typecheck`, `make security`, `make test`.
- Frontend quality gates: `npm run typecheck`, `npm run lint`, `npm run test:coverage`, `npm run build`, `npm run test:mutation`.
- Ensure OpenAPI is current: `make openapi-export` and commit `openapi/openapi.json` when backend routes or schemas change.
- Validate runtime config:
  - `JWT_SECRET`, `CORS_ORIGINS`, `ENABLE_DOCS=false`, `SERVE_STATIC=true` (if serving frontend from backend), `JSON_LOGS=true` for structured logs.
  - `VITE_API_BASE_URL` points at the deployed API; `VITE_TODO_DATA_SOURCE=local` until `/api/todos` exists.
- Verify DB migrations on a staging environment: `make migrate-up` (or `alembic upgrade head`).
- Build and smoke test the release artifact (Docker or platform-specific build).

## Versioning and release notes

- Select the release version (SemVer if applicable) and tag the commit in git.
- Draft release notes covering new features, fixes, and any user-facing behavior changes.
- Document any migration steps or configuration changes required for this release.

## Rollback plan

- Keep the last known-good Docker image tag and environment configuration.
- If the release fails health checks or smoke tests:
  - Re-deploy the previous image tag.
  - Revert any config changes (env vars, secrets) to the prior version.
- If DB migrations were applied:
  - Prefer forward-fix migrations.
  - If rollback is required, use Alembic to downgrade to the previous revision after validating the downgrade path (`alembic history` then `alembic downgrade <rev>`).
- Confirm rollback success by rerunning the smoke tests listed below.

## Observability and smoke tests

- Logs
  - Ensure structured logs are enabled with `JSON_LOGS=true` and review error logs after deployment.
- Health checks
  - Liveness: `GET /api/health/live` should return 200.
  - Readiness: `GET /api/health/ready` should return 200 and validate DB connectivity.
- API smoke tests
  - `POST /api/auth/token` with a known test user (if applicable) returns 200 and a token.
  - `GET /api/auth/me` with the token returns the user profile.
- Frontend smoke tests
  - Load `/` (or the configured SPA entry) and ensure static assets load without console errors.
  - Navigate to `/todos` and verify the list renders; for current contract, keep `VITE_TODO_DATA_SOURCE=local`.
