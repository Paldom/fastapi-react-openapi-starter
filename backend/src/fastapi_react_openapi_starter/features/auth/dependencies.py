from __future__ import annotations

from fastapi import Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.config import get_settings
from fastapi_react_openapi_starter.core.errors import UnauthorizedError
from fastapi_react_openapi_starter.db.database import get_session
from fastapi_react_openapi_starter.db.models.user import User
from fastapi_react_openapi_starter.features.auth.service import AuthService
from fastapi_react_openapi_starter.features.users.repository import UserRepository

# tokenUrl is relative to the mounted API app (/api).
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/token")


async def get_current_user(
    token: str = Depends(oauth2_scheme), session: AsyncSession = Depends(get_session)
) -> User:
    settings = get_settings()
    auth = AuthService(session, settings)
    email = auth.decode_subject(token)

    user = await UserRepository(session).get_by_email(email)
    if not user:
        raise UnauthorizedError(message="User not found", error_code="user_not_found")

    return user
