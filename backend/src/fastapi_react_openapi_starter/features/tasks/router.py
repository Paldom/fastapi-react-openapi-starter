from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.schemas import ErrorResponse
from fastapi_react_openapi_starter.db.database import get_session
from fastapi_react_openapi_starter.features.tasks.schemas import (
    TASKS_MAX_LIMIT,
    TaskCreate,
    TaskRead,
    TaskUpdate,
)
from fastapi_react_openapi_starter.features.tasks.service import TaskService

router = APIRouter()


@router.post(
    "",
    response_model=TaskRead,
    status_code=status.HTTP_201_CREATED,
    operation_id="tasks_create",
)
async def create_task(
    payload: TaskCreate, session: AsyncSession = Depends(get_session)
) -> TaskRead:
    task = await TaskService(session).create_task(payload)
    return TaskRead.model_validate(task)


@router.get(
    "",
    response_model=list[TaskRead],
    operation_id="tasks_list",
)
async def list_tasks(
    limit: int | None = Query(default=None, ge=1, le=TASKS_MAX_LIMIT),
    offset: int = Query(default=0, ge=0),
    session: AsyncSession = Depends(get_session),
) -> list[TaskRead]:
    tasks = await TaskService(session).list_tasks(limit=limit, offset=offset)
    return [TaskRead.model_validate(task) for task in tasks]


@router.patch(
    "/{task_id}",
    response_model=TaskRead,
    operation_id="tasks_update",
    responses={404: {"model": ErrorResponse}},
)
async def update_task(
    task_id: uuid.UUID,
    payload: TaskUpdate,
    session: AsyncSession = Depends(get_session),
) -> TaskRead:
    task = await TaskService(session).update_task(task_id, payload)
    return TaskRead.model_validate(task)


@router.delete(
    "/{task_id}",
    response_model=None,
    status_code=status.HTTP_204_NO_CONTENT,
    operation_id="tasks_delete",
    responses={404: {"model": ErrorResponse}},
)
async def delete_task(task_id: uuid.UUID, session: AsyncSession = Depends(get_session)) -> None:
    await TaskService(session).delete_task(task_id)
