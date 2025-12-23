from __future__ import annotations

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse


class AppError(Exception):
    """Base class for application errors."""

    def __init__(self, *, status_code: int, error_code: str, message: str) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.error_code = error_code
        self.message = message


class NotFoundError(AppError):
    def __init__(self, *, message: str = "Not found", error_code: str = "not_found") -> None:
        super().__init__(status_code=404, error_code=error_code, message=message)


class ConflictError(AppError):
    def __init__(self, *, message: str = "Conflict", error_code: str = "conflict") -> None:
        super().__init__(status_code=409, error_code=error_code, message=message)


class UnauthorizedError(AppError):
    def __init__(self, *, message: str = "Unauthorized", error_code: str = "unauthorized") -> None:
        super().__init__(status_code=401, error_code=error_code, message=message)


class ForbiddenError(AppError):
    def __init__(self, *, message: str = "Forbidden", error_code: str = "forbidden") -> None:
        super().__init__(status_code=403, error_code=error_code, message=message)


class ValidationError(AppError):
    def __init__(
        self, *, message: str = "Validation error", error_code: str = "validation_error"
    ) -> None:
        super().__init__(status_code=400, error_code=error_code, message=message)


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(AppError)
    async def app_error_handler(_: Request, exc: AppError) -> JSONResponse:
        return JSONResponse(
            status_code=exc.status_code,
            content={"error": {"code": exc.error_code, "message": exc.message}},
        )
