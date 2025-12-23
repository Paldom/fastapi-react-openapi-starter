from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.db.database import get_session

router = APIRouter()


@router.get("/live", operation_id="health_live")
async def live() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/ready", operation_id="health_ready")
async def ready(session: AsyncSession = Depends(get_session)) -> dict[str, str]:
    await session.execute(text("SELECT 1"))
    return {"status": "ok"}
