from __future__ import annotations

from fastapi import APIRouter

from fastapi_react_openapi_starter.features.auth.router import router as auth_router
from fastapi_react_openapi_starter.features.health.router import router as health_router
from fastapi_react_openapi_starter.features.tasks.router import router as tasks_router
from fastapi_react_openapi_starter.features.users.router import router as users_router

api_router = APIRouter()
api_router.include_router(health_router, prefix="/health", tags=["health"])
api_router.include_router(auth_router, prefix="/auth", tags=["auth"])
api_router.include_router(users_router, prefix="/users", tags=["users"])
api_router.include_router(tasks_router, prefix="/tasks", tags=["tasks"])
