from __future__ import annotations

import uuid

from passlib.context import CryptContext
from sqlalchemy.ext.asyncio import AsyncSession

from fastapi_react_openapi_starter.core.errors import ConflictError, NotFoundError
from fastapi_react_openapi_starter.db.models.user import User
from fastapi_react_openapi_starter.features.users.repository import UserRepository
from fastapi_react_openapi_starter.features.users.schemas import UserCreate

_pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto", bcrypt__truncate_error=True)


class UserService:
    def __init__(self, session: AsyncSession) -> None:
        self.session = session
        self.repo = UserRepository(session)

    def hash_password(self, password: str) -> str:
        return str(_pwd_context.hash(password))

    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        return bool(_pwd_context.verify(plain_password, hashed_password))

    async def create_user(self, data: UserCreate) -> User:
        existing = await self.repo.get_by_email(str(data.email))
        if existing:
            raise ConflictError(message="Email already registered", error_code="user_email_exists")

        user = User(email=str(data.email), hashed_password=self.hash_password(data.password))
        await self.repo.add(user)
        await self.session.commit()
        await self.session.refresh(user)
        return user

    async def get_user(self, user_id: uuid.UUID) -> User:
        user = await self.repo.get_by_id(user_id)
        if not user:
            raise NotFoundError(message="User not found", error_code="user_not_found")
        return user

    async def list_users(self, *, limit: int = 100, offset: int = 0) -> tuple[list[User], int]:
        users = await self.repo.list(limit=limit, offset=offset)
        total = await self.repo.count()
        return users, total
