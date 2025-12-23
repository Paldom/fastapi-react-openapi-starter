SHELL := /bin/bash

.PHONY: help
help:
	@echo "Targets:"
	@echo "  dev-db            Start Postgres in docker"
	@echo "  dev-api           Run backend locally (requires deps installed)"
	@echo "  lint              Ruff format check + lint"
	@echo "  format            Ruff format + auto-fix"
	@echo "  typecheck         Mypy"
	@echo "  security          Bandit"
	@echo "  test              Pytest (expects DB running)"
	@echo "  migrate-up        Alembic upgrade head"
	@echo "  migrate-new       Create a new Alembic revision (autogenerate)"
	@echo "  openapi-export    Export OpenAPI to ./openapi/openapi.json"
	@echo "  frontend-build    Build frontend and copy to backend/static"
	@echo "  frontend-lint     Run frontend eslint"
	@echo "  frontend-typecheck Type-check frontend"
	@echo "  frontend-test     Run frontend tests with coverage"
	@echo "  ci                Run backend + frontend checks"

.PHONY: dev-db
dev-db:
	docker compose up -d db

.PHONY: dev-api
dev-api:
	cd backend && uvicorn fastapi_react_openapi_starter.main:app --host 0.0.0.0 --port 3000 --reload

.PHONY: lint
lint:
	cd backend && ruff format --check .
	cd backend && ruff check .

.PHONY: format
format:
	cd backend && ruff format .
	cd backend && ruff check --fix .

.PHONY: typecheck
typecheck:
	cd backend && mypy --config-file pyproject.toml src

.PHONY: security
security:
	cd backend && bandit -c pyproject.toml -r src

.PHONY: test
test:
	pytest backend/tests

.PHONY: migrate-up
migrate-up:
	cd backend && DATABASE_URL=$${DATABASE_URL:-postgresql+asyncpg://app:app@localhost:5432/app} \
	alembic upgrade head

.PHONY: migrate-new
migrate-new:
	cd backend && alembic revision --autogenerate -m "$(m)"

.PHONY: openapi-export
openapi-export:
	python backend/scripts/export_openapi.py

.PHONY: frontend-build
frontend-build:
	cd frontend && npm ci && npm run build
	rm -rf backend/static
	mkdir -p backend/static
	cp -R frontend/dist/* backend/static/

.PHONY: frontend-lint
frontend-lint:
	cd frontend && npm run lint

.PHONY: frontend-typecheck
frontend-typecheck:
	cd frontend && npm run typecheck

.PHONY: frontend-test
frontend-test:
	cd frontend && npm run test:coverage

.PHONY: ci
ci: lint typecheck security test frontend-lint frontend-typecheck frontend-test
