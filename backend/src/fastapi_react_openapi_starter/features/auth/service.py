from __future__ import annotations

from datetime import UTC, datetime, timedelta

from jose import JWTError, jwt
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.config import Settings
from fastapi_react_openapi_starter.core.errors import UnauthorizedError
from fastapi_react_openapi_starter.db.models.user import User
from fastapi_react_openapi_starter.features.users.repository import UserRepository
from fastapi_react_openapi_starter.features.users.service import UserService


class AuthService:
    def __init__(self, session: AsyncSession, settings: Settings) -> None:
        self.session = session
        self.settings = settings
        self.user_repo = UserRepository(session)
        self.user_service = UserService(session)

    async def authenticate(self, *, email: str, password: str) -> User:
        user = await self.user_repo.get_by_email(email)
        if not user or not self.user_service.verify_password(password, user.hashed_password):
            raise UnauthorizedError(message="Invalid credentials", error_code="invalid_credentials")
        return user

    def create_access_token(self, *, subject: str) -> str:
        expire = datetime.now(UTC) + timedelta(minutes=self.settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        payload: dict[str, str | datetime] = {"sub": subject, "exp": expire}
        return str(
            jwt.encode(payload, self.settings.JWT_SECRET, algorithm=self.settings.JWT_ALGORITHM)
        )

    def decode_subject(self, token: str) -> str:
        try:
            payload = jwt.decode(
                token, self.settings.JWT_SECRET, algorithms=[self.settings.JWT_ALGORITHM]
            )
            subject = payload.get("sub")
            if not subject:
                raise UnauthorizedError(message="Invalid token", error_code="invalid_token")
            return str(subject)
        except JWTError as exc:
            raise UnauthorizedError(message="Invalid token", error_code="invalid_token") from exc
