from __future__ import annotations

from fastapi import APIRouter, Depends, Request
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.config import get_settings
from fastapi_react_openapi_starter.core.limits import limiter
from fastapi_react_openapi_starter.core.schemas import ErrorResponse
from fastapi_react_openapi_starter.db.database import get_session
from fastapi_react_openapi_starter.db.models.user import User
from fastapi_react_openapi_starter.features.auth.dependencies import get_current_user
from fastapi_react_openapi_starter.features.auth.schemas import Token
from fastapi_react_openapi_starter.features.auth.service import AuthService
from fastapi_react_openapi_starter.features.users.schemas import UserRead

router = APIRouter()


@router.post(
    "/token",
    response_model=Token,
    operation_id="auth_token",
    responses={401: {"model": ErrorResponse}},
)
@limiter.limit("5/minute")
async def login(
    request: Request,
    form: OAuth2PasswordRequestForm = Depends(OAuth2PasswordRequestForm),
    session: AsyncSession = Depends(get_session),
) -> Token:
    settings = get_settings()
    auth = AuthService(session, settings)
    user = await auth.authenticate(email=form.username, password=form.password)
    token = auth.create_access_token(subject=user.email)
    return Token(access_token=token)


@router.get(
    "/me",
    response_model=UserRead,
    operation_id="auth_me",
    responses={401: {"model": ErrorResponse}},
)
async def me(
    user: User = Depends(get_current_user),
) -> UserRead:
    return UserRead.model_validate(user)
