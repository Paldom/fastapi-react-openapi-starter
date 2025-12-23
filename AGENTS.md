# Agent Instructions (Backend + Contract)

## Architecture
- Backend is feature-first under `backend/src/fastapi_react_openapi_starter/features/*`.
- Routes should be in `router.py`, domain schemas in `schemas.py`, DB access in `repository.py`, logic in `service.py`.
- Avoid cross-feature imports; depend on stable interfaces (schemas/services) where possible.

## Contract-first workflow (OpenAPI)
- The repo exports FastAPI OpenAPI spec to `openapi/openapi.json`.
- When modifying backend routes or schemas, run:
  - `make openapi-export`
  - Commit the updated contract.

## Quality gates
Before committing, run:
- `make lint`
- `make typecheck`
- `make security`
- `make test`

## Invariants
- API base path is `/api` and backend runs on port 3000.
- `GET /api/health/live` and `/api/health/ready` must remain stable.
- Do not change frontend architecture; only adjust references to the OpenAPI path if needed.
