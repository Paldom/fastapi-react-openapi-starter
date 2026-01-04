from __future__ import annotations

import asyncio
import os
import subprocess
import sys
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from pathlib import Path

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine

# Add backend/src to path for imports
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from fastapi_react_openapi_starter.core.config import Settings
from fastapi_react_openapi_starter.db.database import db
from fastapi_react_openapi_starter.main import create_app


@pytest.fixture(scope="session")
def settings() -> Settings:
    # Use env DATABASE_URL (CI sets it), but disable docs/static for tests.
    database_url = os.environ.get("DATABASE_URL", "postgresql+asyncpg://app:app@localhost:5432/app")
    return Settings(DATABASE_URL=database_url, SERVE_STATIC=False, ENABLE_DOCS=False)


@pytest.fixture(scope="session", autouse=True)
def migrate_db() -> None:
    # Apply migrations once per test run.
    backend_dir = Path(__file__).resolve().parents[1]
    database_url = os.environ.get("DATABASE_URL")
    has_database_env = database_url is not None
    if database_url is None:
        database_url = "postgresql+asyncpg://app:app@localhost:5432/app"

    if not asyncio.run(can_connect(database_url)):
        message = "Postgres is not available. Run `make dev-db` or set DATABASE_URL."
        if has_database_env:
            pytest.fail(message)
        pytest.skip(message)

    env = os.environ.copy()
    env["DATABASE_URL"] = database_url
    subprocess.run(["alembic", "upgrade", "head"], cwd=backend_dir, check=True, env=env)


async def can_connect(database_url: str) -> bool:
    engine = create_async_engine(database_url, pool_pre_ping=True)
    try:
        async with engine.connect() as connection:
            await connection.execute(text("SELECT 1"))
        return True
    except Exception:
        return False
    finally:
        await engine.dispose()


@asynccontextmanager
async def lifespan_wrapper(settings: Settings) -> AsyncIterator[None]:
    """Initialize and dispose of database for tests."""
    db.init(settings.DATABASE_URL)
    try:
        yield
    finally:
        async with db.sessionmaker() as session:
            await session.execute(text("TRUNCATE TABLE tasks, users RESTART IDENTITY CASCADE"))
            await session.commit()
        await db.dispose()


@pytest.fixture
async def client(settings: Settings) -> AsyncIterator[AsyncClient]:
    async with lifespan_wrapper(settings):
        app = create_app(settings)
        transport = ASGITransport(app=app)
        async with AsyncClient(transport=transport, base_url="http://test") as ac:
            yield ac
