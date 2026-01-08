# OpenAPI Contract

This folder is the **shared contract** for the monorepo.

## Source of truth
This repo exports the backend's FastAPI OpenAPI document to:

- `openapi/openapi.json`

## Base path
The API app is mounted under `/api`, so the OpenAPI paths are relative (e.g., `/users`). Clients should prefix requests with `/api`.

## Update flow
1. Update backend routes/schemas.
2. Export spec: `make openapi-export`
3. Regenerate frontend client & MSW mocks: `cd frontend && npm run api:gen`
4. Commit the updated `openapi/openapi.json` and generated client files.
