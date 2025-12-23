from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.schemas import ErrorResponse
from fastapi_react_openapi_starter.db.database import get_session
from fastapi_react_openapi_starter.features.auth.dependencies import get_current_user
from fastapi_react_openapi_starter.features.users.schemas import (
    UserCreate,
    UserRead,
    UsersPage,
)
from fastapi_react_openapi_starter.features.users.service import UserService

router = APIRouter()


@router.post(
    "",
    response_model=UserRead,
    status_code=status.HTTP_201_CREATED,
    operation_id="users_create",
    responses={409: {"model": ErrorResponse}},
)
async def create_user(
    payload: UserCreate, session: AsyncSession = Depends(get_session)
) -> UserRead:
    user = await UserService(session).create_user(payload)
    return UserRead.model_validate(user)


@router.get(
    "/{user_id}",
    response_model=UserRead,
    operation_id="users_get",
    dependencies=[Depends(get_current_user)],
    responses={404: {"model": ErrorResponse}, 401: {"model": ErrorResponse}},
)
async def get_user(user_id: uuid.UUID, session: AsyncSession = Depends(get_session)) -> UserRead:
    user = await UserService(session).get_user(user_id)
    return UserRead.model_validate(user)


@router.get(
    "",
    response_model=UsersPage,
    operation_id="users_list",
    dependencies=[Depends(get_current_user)],
    responses={401: {"model": ErrorResponse}},
)
async def list_users(
    limit: int = Query(default=100, ge=1, le=1000),
    offset: int = Query(default=0, ge=0),
    session: AsyncSession = Depends(get_session),
) -> UsersPage:
    users, total = await UserService(session).list_users(limit=limit, offset=offset)
    return UsersPage(
        items=[UserRead.model_validate(u) for u in users],
        total=total,
        limit=limit,
        offset=offset,
    )
