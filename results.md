# Testing & Coverage - Results

## What I changed

* Centralized the tasks list max limit in `TASKS_MAX_LIMIT` and reused it in the router + limit validation test to match backend constraints.

## Commands I ran (and results)

* `docker compose up -d db`
  * **Result:** Failed (permission denied connecting to Docker daemon socket).
* `initdb -D .tmp/pgdata --username=app --auth=trust --no-instructions`
  * **Result:** Failed (sysv shared memory not permitted; initdb bootstrap aborted).
* `pg_ctl -D .tmp/pgdata14 -o "-p 5433 -c shared_memory_type=mmap -c dynamic_shared_memory_type=posix" -l .tmp/pgdata14.log start`
  * **Result:** Failed (shared memory operations not permitted).
* `DATABASE_URL=postgresql+asyncpg://app:app@localhost:5433/app make test`
  * **Result:** Failed (Postgres not available; tests abort in `migrate_db`).
* `npm ci --prefer-offline --no-audit` (in `frontend`)
  * **Result:** Succeeded.
* `TMPDIR=$PWD/.tmp VITE_CACHE_DIR=$PWD/.vite npm run test:coverage` (in `frontend`)
  * **Result:** Passed (28 files, 152 tests; coverage report generated).
* `TMPDIR=$PWD/.tmp VITE_CACHE_DIR=$PWD/.vite npm run test:mutation` (in `frontend`)
  * **Result:** Failed (`stryker` could not bind logging server; listen EPERM in sandbox).

## Risks / Follow-ups

* Backend unit_test gate still blocked until Postgres can run inside the sandbox (shared memory operations denied).
* Mutation gate blocked by sandbox network restrictions (Stryker logging server cannot bind a local port).
