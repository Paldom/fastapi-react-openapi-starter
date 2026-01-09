from __future__ import annotations

import uuid
from typing import Any

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.db.models.todo import Todo


class TodoRepository:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create_todo(self, todo: Todo) -> Todo:
        self.session.add(todo)
        return todo

    async def list_todos(
        self,
        *,
        user_id: uuid.UUID,
        limit: int = 100,
        offset: int = 0,
    ) -> list[Todo]:
        stmt = (
            select(Todo)
            .where(Todo.user_id == user_id)
            .order_by(Todo.created_at.desc())
            .limit(limit)
            .offset(offset)
        )
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def count_todos(self, *, user_id: uuid.UUID) -> int:
        result = await self.session.execute(
            select(func.count()).select_from(Todo).where(Todo.user_id == user_id)
        )
        return result.scalar_one()

    async def get_by_id(self, todo_id: uuid.UUID) -> Todo | None:
        result = await self.session.execute(select(Todo).where(Todo.id == todo_id))
        return result.scalar_one_or_none()

    async def update_todo(self, todo: Todo, updates: dict[str, Any]) -> Todo:
        for field, value in updates.items():
            setattr(todo, field, value)
        self.session.add(todo)
        return todo

    async def delete_todo(self, todo: Todo) -> None:
        await self.session.delete(todo)
