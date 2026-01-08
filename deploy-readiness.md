# Deploy Readiness

## Local CI parity

- CI workflows: `.github/workflows/backend-ci.yml`, `.github/workflows/frontend-ci.yml`.
- Backend parity: `make dev-db`, `make ci`, `make migrate-up`, `make openapi-export`, then `git diff --exit-code openapi`.
- Frontend parity: `cd frontend && npm ci`, `npm run typecheck`, `npm run lint`, `npm run test:coverage`, `npm run build`, `npm run test:mutation`.
- CI installs Playwright browsers: `cd frontend && npx playwright install --with-deps chromium`.
- Optional: `act` can mirror the GitHub Actions workflows locally.

## Release checklist

- Review the product spec at `specs/001-todo-list/spec.md` (missing in this worktree).
- Run the local CI parity steps above and ensure all gates pass.
- Ensure OpenAPI is current: `make openapi-export` then `git diff --exit-code openapi`.
- Apply migrations: `make migrate-up` (ensure a DB backup exists before prod deploys).
- If serving static assets from the backend, run `make frontend-build`.
- Build and publish the container image; keep the previous image/tag available for rollback.
- Configure required env vars: `ENV=prod`, `JWT_SECRET`, `DATABASE_URL`, `CORS_ORIGINS`, `SERVE_STATIC`, `ENABLE_DOCS`, `JSON_LOGS`.
- Execute smoke tests and verify `/api/health/live` and `/api/health/ready`.

## Rollout plan

- Deploy to staging/canary with the new image/tag and updated env vars.
- Run migrations, verify `/api/health/*`, and complete smoke tests.
- Monitor logs/error rates/latency for at least one full business cycle or agreed window.
- Promote to full traffic; confirm dashboards and alerts remain green.

## Versioning and release notes

- Choose a release tag (semver/date) and align the container image tag.
- Record release notes (features, fixes, migrations, OpenAPI changes, known issues) in the release system.

## Rollback plan

- Re-deploy the previously known-good image/tag and revert any config changes.
- If a migration was applied and is reversible, run `alembic downgrade -1`; otherwise restore from the latest DB backup.
- Roll back frontend static assets by redeploying the prior `backend/static` bundle (if used).
- Re-run health checks and smoke tests to confirm recovery.

## Observability and smoke tests

- Logs: set `JSON_LOGS=true` in prod and confirm `X-Request-ID` is present for request tracing.
- Health checks:
  - `curl -fsS http://localhost:3000/api/health/live`
  - `curl -fsS http://localhost:3000/api/health/ready`
- Auth + user flow (adjust base URL for environment):

```bash
BASE_URL="http://localhost:3000"

curl -fsS -X POST "$BASE_URL/api/users" \
  -H "Content-Type: application/json" \
  -d '{"email":"smoke@example.com","password":"SuperSecret123"}'

curl -fsS -X POST "$BASE_URL/api/auth/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=smoke@example.com&password=SuperSecret123"

# Copy access_token from the response, then:
TOKEN="..."
curl -fsS -H "Authorization: Bearer $TOKEN" "$BASE_URL/api/auth/me"
curl -fsS -H "Authorization: Bearer $TOKEN" "$BASE_URL/api/users?limit=1&offset=0"
```
