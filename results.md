# results.md - SDLC run report

> Required paper trail. Fill this in as you work. Be specific.

## Problem statement

- Spec: `specs/001-todo-list/spec.md` (missing in this worktree)
- Objective: produce deploy readiness artifacts (CI parity notes, release checklist, rollback plan, observability/smoke tests) and update `results.md`.

## Context used

- `AGENTS.md`
- `deploy-readiness.md`
- `Makefile`
- `.github/workflows/backend-ci.yml`
- `.github/workflows/frontend-ci.yml`
- `results.md` (previous contents)

## Deliverables

- `deploy-readiness.md` - local CI parity notes, release checklist, rollout/rollback plan, observability/smoke tests.
- `results.md` - updated release readiness report.

## Pipeline audit notes

- CI workflows are defined in `.github/workflows/backend-ci.yml` and `.github/workflows/frontend-ci.yml`.
- Backend CI: ruff format check + lint, mypy, bandit, DB migration, pytest, OpenAPI export with `git diff --exit-code`.
- Frontend CI: npm ci, Playwright install, typecheck, lint, test:coverage, build, mutation tests, artifacts upload.
- `make ci` covers backend lint/typecheck/security/test and frontend lint/typecheck/test only; parity also needs DB migration, OpenAPI export verification, frontend build, Playwright install, and mutation tests.

## Rollback plan

- Re-deploy previous image/tag and revert config changes.
- If migrations were applied, downgrade if reversible or restore from DB backup.
- Re-run health checks and smoke tests.

## Verification steps

- `curl -fsS http://localhost:3000/api/health/live`
- `curl -fsS http://localhost:3000/api/health/ready`
- Auth flow and user read checks documented in `deploy-readiness.md`.
- Not run in this session.

## Commands executed

- `ls`
- `ls -a`
- `ls .sdlc`
- `sed -n '1,200p' specs/001-todo-list/spec.md`
- `rg --files -g 'spec.md'`
- `rg --files -g 'specs/**'`
- `rg --files -g '*spec*'`
- `sed -n '1,200p' deploy-readiness.md`
- `sed -n '1,200p' AGENTS.md`
- `sed -n '1,200p' Makefile`
- `ls .github`
- `ls .github/workflows`
- `sed -n '1,200p' .github/workflows/backend-ci.yml`
- `sed -n '1,200p' .github/workflows/frontend-ci.yml`
- `rg --files -g 'CHANGELOG*'`

## Gate results (self-run)

- pipeline_local: not run (not requested)

## Risks / follow-ups

- Missing `specs/001-todo-list/spec.md` blocks verification against acceptance criteria.
- Local parity gaps remain if DB migration, OpenAPI export verification, frontend build, Playwright install, and mutation tests are skipped.
