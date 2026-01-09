# Deploy Readiness - Todo List

## Scope
- Feature: Todo list (`specs/001-todo-list/spec.md`)
- Services: FastAPI backend, React frontend, Postgres

## CI parity notes
- No CI pipeline config found in repo; local parity is `make ci` (backend + frontend checks).
- Backend tests require Postgres running (use `make dev-db` or a shared DB).
- Contract changes require `make openapi-export` and committing `openapi/openapi.json`.
- If CI is added, mirror `make ci` and ensure secrets (`JWT_SECRET`) are injected for prod-like runs (use `act` for local GitHub Actions parity if applicable).

## Release checklist
- [ ] Confirm runtime config: `ENV=prod`, `JWT_SECRET` set, `CORS_ORIGINS` correct, `SERVE_STATIC=true` if serving frontend via backend, `JSON_LOGS=true` for structured logs.
- [ ] Database ready: snapshot/backup, run `make migrate-up`, verify connectivity.
- [ ] Build artifacts: run `make frontend-build` (or build frontend independently) before deploy.
- [ ] Contract: run `make openapi-export` if backend routes/schemas changed.
- [ ] Quality gates: `make lint`, `make typecheck`, `make security`, `make test`, `make frontend-lint`, `make frontend-typecheck`, `make frontend-test` (or `make ci`).
- [ ] Smoke tests: run the API checks in the smoke test section after deploy.
- [ ] Version tag + notes: tag container/image with git SHA or SemVer and record release notes (include migrations + contract changes).

## Rollout plan
- Pre-deploy: confirm backup/snapshot, validate env vars, and stage `make migrate-up` if required.
- Deploy: build/push artifacts, deploy backend, then deploy frontend (or `SERVE_STATIC=true` for backend-hosted assets).
- Post-deploy: check health endpoints, run smoke tests, and monitor logs for elevated 4xx/5xx.

## Versioning and release notes
- No explicit versioning scheme found; use git SHA or SemVer tags for container/image builds.
- Release notes should link to `specs/001-todo-list/spec.md` and mention DB migration `0002_add_todos` and any contract updates.

## Rollback plan
- App rollback: redeploy the previous container image/tag and confirm health endpoints.
- DB rollback:
  - Migration `0002_add_todos` adds `todos` table and indexes.
  - If schema rollback is required, take a DB snapshot, run `alembic downgrade 0001_initial`, then redeploy the previous app.
  - Note: downgrading drops the `todos` table and loses todo data.
- Emergency mitigation: disable todo routes via routing or feature flag if DB rollback is unsafe.

## Observability
- Health checks: `/api/health/live` (liveness) and `/api/health/ready` (readiness).
- Request tracing: `X-Request-ID` header is accepted and returned; logs include request IDs.
- Logging: `LOG_LEVEL` controls verbosity; `JSON_LOGS=true` enables structured logs for centralized ingestion.
- Rate limits: auth token endpoint is limited (5/min); monitor 429s.

## Smoke tests (API)
Base URL: `http://localhost:3000/api`

Requires `jq` for token/id extraction in the commands below.

```bash
curl -fsS http://localhost:3000/api/health/live
curl -fsS http://localhost:3000/api/health/ready

curl -fsS -X POST http://localhost:3000/api/users \
  -H 'Content-Type: application/json' \
  -d '{"email":"demo@example.com","password":"password"}'

TOKEN="$(curl -fsS -X POST http://localhost:3000/api/auth/token \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -d 'username=demo@example.com&password=password' | jq -r .access_token)"

TODO_ID="$(curl -fsS -X POST http://localhost:3000/api/todos \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"description":"Ship it"}' | jq -r .id)"

curl -fsS -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/todos

curl -fsS -X PATCH http://localhost:3000/api/todos/$TODO_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"is_completed":true}'

curl -fsS -X DELETE http://localhost:3000/api/todos/$TODO_ID \
  -H "Authorization: Bearer $TOKEN"
```
