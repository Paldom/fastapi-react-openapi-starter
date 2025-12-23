from __future__ import annotations

from functools import lru_cache
from pathlib import Path

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(".env", ".env.local"),
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    APP_NAME: str = "fastapi-react-openapi-starter"
    VERSION: str = "0.1.0"

    ENV: str = Field(default="local", description="local|test|prod")
    HOST: str = "0.0.0.0"
    PORT: int = 3000

    DATABASE_URL: str = "postgresql+asyncpg://app:app@localhost:5432/app"

    CORS_ORIGINS: str = "http://localhost:5173"

    SERVE_STATIC: bool = True
    STATIC_DIR: str = "static"

    ENABLE_DOCS: bool = True

    LOG_LEVEL: str = "INFO"
    JSON_LOGS: bool = False

    JWT_SECRET: str = Field(
        default="change-me", description="Set via environment variable in non-local envs"
    )
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    @model_validator(mode="after")
    def validate_security_settings(self) -> Settings:
        if self.ENV.lower() == "prod" and self.JWT_SECRET == "change-me":  # nosec B105
            raise ValueError("JWT_SECRET must be set in production")
        return self

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]

    @property
    def backend_root(self) -> Path:
        # backend/src/fastapi_react_openapi_starter/core/config.py -> parents[3] == backend/
        return Path(__file__).resolve().parents[3]

    @property
    def static_dir_path(self) -> Path:
        return (self.backend_root / self.STATIC_DIR).resolve()


@lru_cache
def get_settings() -> Settings:
    return Settings()
