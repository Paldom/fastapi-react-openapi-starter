from __future__ import annotations

import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.db.models.task import Task


class TaskRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def get_by_id(self, task_id: uuid.UUID) -> Task | None:
        result = await self.session.execute(select(Task).where(Task.id == task_id))
        return result.scalar_one_or_none()

    async def list(self, *, limit: int | None = None, offset: int = 0) -> list[Task]:
        stmt = select(Task).order_by(Task.created_at.asc(), Task.id.asc())
        if offset:
            stmt = stmt.offset(offset)
        if limit is not None:
            stmt = stmt.limit(limit)
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def add(self, task: Task) -> Task:
        self.session.add(task)
        return task

    async def delete(self, task: Task) -> None:
        await self.session.delete(task)
