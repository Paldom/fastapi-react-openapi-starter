from __future__ import annotations

import uuid

from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.errors import ForbiddenError, NotFoundError
from fastapi_react_openapi_starter.db.models.todo import Todo
from fastapi_react_openapi_starter.db.models.user import User
from fastapi_react_openapi_starter.features.todos.repository import TodoRepository
from fastapi_react_openapi_starter.features.todos.schemas import TodoCreate, TodoUpdate


class TodoService:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session
        self.repo = TodoRepository(session)

    async def create_todo(self, user: User, data: TodoCreate) -> Todo:
        todo = Todo(user_id=user.id, description=data.description)
        await self.repo.create_todo(todo)
        await self.session.commit()
        await self.session.refresh(todo)
        return todo

    async def list_todos(
        self,
        user: User,
        *,
        limit: int = 100,
        offset: int = 0,
    ) -> tuple[list[Todo], int]:
        todos = await self.repo.list_todos(user_id=user.id, limit=limit, offset=offset)
        total = await self.repo.count_todos(user_id=user.id)
        return todos, total

    async def get_todo(self, user: User, todo_id: uuid.UUID) -> Todo:
        todo = await self.repo.get_by_id(todo_id)
        if not todo:
            raise NotFoundError(message="Todo not found", error_code="todo_not_found")
        if todo.user_id != user.id:
            raise ForbiddenError(message="Not authorized", error_code="todo_forbidden")
        return todo

    async def update_todo(self, user: User, todo_id: uuid.UUID, data: TodoUpdate) -> Todo:
        todo = await self.repo.get_by_id(todo_id)
        if not todo:
            raise NotFoundError(message="Todo not found", error_code="todo_not_found")
        if todo.user_id != user.id:
            raise ForbiddenError(message="Not authorized", error_code="todo_forbidden")

        updates = data.model_dump(exclude_unset=True)
        if updates:
            await self.repo.update_todo(todo, updates)
            await self.session.commit()
            await self.session.refresh(todo)

        return todo

    async def delete_todo(self, user: User, todo_id: uuid.UUID) -> None:
        todo = await self.repo.get_by_id(todo_id)
        if not todo:
            raise NotFoundError(message="Todo not found", error_code="todo_not_found")
        if todo.user_id != user.id:
            raise ForbiddenError(message="Not authorized", error_code="todo_forbidden")
        await self.repo.delete_todo(todo)
        await self.session.commit()
