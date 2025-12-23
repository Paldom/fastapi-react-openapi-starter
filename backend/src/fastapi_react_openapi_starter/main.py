from __future__ import annotations

from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware

from fastapi_react_openapi_starter.api.router import api_router
from fastapi_react_openapi_starter.core.config import Settings, get_settings
from fastapi_react_openapi_starter.core.errors import register_exception_handlers
from fastapi_react_openapi_starter.core.limits import limiter
from fastapi_react_openapi_starter.core.logging import configure_logging
from fastapi_react_openapi_starter.core.middleware import RequestIDMiddleware
from fastapi_react_openapi_starter.db.database import db


def build_api_app(settings: Settings) -> FastAPI:
    api_app = FastAPI(
        title=settings.APP_NAME,
        version=settings.VERSION,
        openapi_url="/openapi.json",
        docs_url="/docs" if settings.ENABLE_DOCS else None,
        redoc_url="/redoc" if settings.ENABLE_DOCS else None,
    )

    api_app.state.limiter = limiter
    api_app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)  # type: ignore[arg-type]
    api_app.add_middleware(SlowAPIMiddleware)

    api_app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    api_app.include_router(api_router)
    register_exception_handlers(api_app)
    return api_app


def build_root_app(settings: Settings) -> FastAPI:
    @asynccontextmanager
    async def lifespan(_: FastAPI) -> AsyncIterator[None]:
        configure_logging(level=settings.LOG_LEVEL, json_logs=settings.JSON_LOGS)
        db.init(settings.DATABASE_URL)
        await db.wait_for_connection()
        yield
        await db.dispose()

    # Root app does not expose docs; API sub-app does.
    app = FastAPI(
        title=settings.APP_NAME,
        version=settings.VERSION,
        docs_url=None,
        redoc_url=None,
        openapi_url=None,
        lifespan=lifespan,
    )

    # Add request ID middleware for request tracing
    app.add_middleware(RequestIDMiddleware)

    # Mount API under /api (paths in OpenAPI remain "/health/...", base URL is /api).
    app.mount("/api", build_api_app(settings))

    # Serve built frontend from backend/static (when enabled)
    if settings.SERVE_STATIC:
        static_dir = settings.static_dir_path

        @app.get("/{full_path:path}", include_in_schema=False)
        async def serve_frontend(full_path: str) -> FileResponse:
            if not static_dir.exists():
                raise HTTPException(
                    status_code=404, detail="Static assets not built. Run `make frontend-build`."
                )

            candidate = (static_dir / full_path).resolve()
            try:
                candidate.relative_to(static_dir.resolve())
            except ValueError as exc:
                raise HTTPException(status_code=404) from exc

            if candidate.is_file():
                return FileResponse(candidate)

            index_file = static_dir / "index.html"
            if index_file.exists():
                return FileResponse(index_file)

            raise HTTPException(status_code=404, detail="index.html not found")

    return app


def create_app(settings: Settings | None = None) -> FastAPI:
    resolved = settings or get_settings()
    return build_root_app(resolved)


app = create_app()
