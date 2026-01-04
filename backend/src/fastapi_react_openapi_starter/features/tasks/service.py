from __future__ import annotations

import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.errors import NotFoundError
from fastapi_react_openapi_starter.db.models.task import Task
from fastapi_react_openapi_starter.features.tasks.repository import TaskRepository
from fastapi_react_openapi_starter.features.tasks.schemas import TaskCreate, TaskUpdate


class TaskService:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session
        self.repo = TaskRepository(session)

    async def create_task(self, data: TaskCreate) -> Task:
        task = Task(description=data.description, completed=False)
        await self.repo.add(task)
        await self.session.commit()
        await self.session.refresh(task)
        return task

    async def list_tasks(self, *, limit: int | None = None, offset: int = 0) -> list[Task]:
        return await self.repo.list(limit=limit, offset=offset)

    async def update_task(self, task_id: uuid.UUID, data: TaskUpdate) -> Task:
        task = await self.repo.get_by_id(task_id)
        if not task:
            raise NotFoundError(message="Task not found", error_code="task_not_found")
        task.completed = data.completed
        await self.session.commit()
        await self.session.refresh(task)
        return task

    async def delete_task(self, task_id: uuid.UUID) -> None:
        task = await self.repo.get_by_id(task_id)
        if not task:
            raise NotFoundError(message="Task not found", error_code="task_not_found")
        await self.repo.delete(task)
        await self.session.commit()
