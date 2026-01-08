from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, Query, Response, status
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.schemas import ErrorResponse
from fastapi_react_openapi_starter.db.database import get_session
from fastapi_react_openapi_starter.db.models.user import User
from fastapi_react_openapi_starter.features.auth.dependencies import get_current_user
from fastapi_react_openapi_starter.features.todos.schemas import (
    TodoCreate,
    TodoRead,
    TodosPage,
    TodoUpdate,
)
from fastapi_react_openapi_starter.features.todos.service import TodoService

router = APIRouter()


@router.post(
    "",
    response_model=TodoRead,
    status_code=status.HTTP_201_CREATED,
    operation_id="todos_create",
    responses={401: {"model": ErrorResponse}},
)
async def create_todo(
    payload: TodoCreate,
    session: AsyncSession = Depends(get_session),
    user: User = Depends(get_current_user),
) -> TodoRead:
    todo = await TodoService(session).create_todo(user, payload)
    return TodoRead.model_validate(todo)


@router.get(
    "",
    response_model=TodosPage,
    operation_id="todos_list",
    responses={401: {"model": ErrorResponse}},
)
async def list_todos(
    limit: int = Query(default=100, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    session: AsyncSession = Depends(get_session),
    user: User = Depends(get_current_user),
) -> TodosPage:
    todos, total = await TodoService(session).list_todos(user, limit=limit, offset=offset)
    return TodosPage(
        items=[TodoRead.model_validate(todo) for todo in todos],
        total=total,
        limit=limit,
        offset=offset,
    )


@router.get(
    "/{todo_id}",
    response_model=TodoRead,
    operation_id="todos_get",
    responses={
        401: {"model": ErrorResponse},
        403: {"model": ErrorResponse},
        404: {"model": ErrorResponse},
    },
)
async def get_todo(
    todo_id: uuid.UUID,
    session: AsyncSession = Depends(get_session),
    user: User = Depends(get_current_user),
) -> TodoRead:
    todo = await TodoService(session).get_todo(user, todo_id)
    return TodoRead.model_validate(todo)


@router.patch(
    "/{todo_id}",
    response_model=TodoRead,
    operation_id="todos_update",
    responses={
        401: {"model": ErrorResponse},
        403: {"model": ErrorResponse},
        404: {"model": ErrorResponse},
    },
)
async def update_todo(
    todo_id: uuid.UUID,
    payload: TodoUpdate,
    session: AsyncSession = Depends(get_session),
    user: User = Depends(get_current_user),
) -> TodoRead:
    todo = await TodoService(session).update_todo(user, todo_id, payload)
    return TodoRead.model_validate(todo)


@router.delete(
    "/{todo_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    operation_id="todos_delete",
    responses={
        401: {"model": ErrorResponse},
        403: {"model": ErrorResponse},
        404: {"model": ErrorResponse},
    },
)
async def delete_todo(
    todo_id: uuid.UUID,
    session: AsyncSession = Depends(get_session),
    user: User = Depends(get_current_user),
) -> Response:
    await TodoService(session).delete_todo(user, todo_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
