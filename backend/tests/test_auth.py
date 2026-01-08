from __future__ import annotations

import uuid
from datetime import UTC, datetime, timedelta

from httpx import AsyncClient
from jose import jwt

from fastapi_react_openapi_starter.core.config import Settings


async def test_auth_flow(client: AsyncClient) -> None:
    """Test the full auth flow: register, login, and get current user."""
    email = f"auth-user-{uuid.uuid4()}@example.com"
    password = "SecurePassword123"

    # Create user
    create_res = await client.post("/api/users", json={"email": email, "password": password})
    assert create_res.status_code == 201

    # Login
    login_res = await client.post("/api/auth/token", data={"username": email, "password": password})
    assert login_res.status_code == 200
    token_data = login_res.json()
    assert "access_token" in token_data
    assert token_data["token_type"] == "bearer"

    # Get current user
    me_res = await client.get(
        "/api/auth/me", headers={"Authorization": f"Bearer {token_data['access_token']}"}
    )
    assert me_res.status_code == 200
    me_data = me_res.json()
    assert me_data["email"] == email


async def test_auth_invalid_credentials(client: AsyncClient) -> None:
    """Test login with invalid credentials."""
    login_res = await client.post(
        "/api/auth/token",
        data={"username": "nonexistent@example.com", "password": "wrongpassword"},
    )
    assert login_res.status_code == 401
    assert login_res.json()["error"]["code"] == "invalid_credentials"


async def test_auth_invalid_password(client: AsyncClient) -> None:
    email = f"auth-password-{uuid.uuid4()}@example.com"
    password = "SecurePassword123"

    create_res = await client.post("/api/users", json={"email": email, "password": password})
    assert create_res.status_code == 201

    login_res = await client.post(
        "/api/auth/token", data={"username": email, "password": "WrongPassword123"}
    )
    assert login_res.status_code == 401
    assert login_res.json()["error"]["code"] == "invalid_credentials"


async def test_auth_invalid_token(client: AsyncClient) -> None:
    """Test accessing protected endpoint with invalid token."""
    me_res = await client.get("/api/auth/me", headers={"Authorization": "Bearer invalid-token"})
    assert me_res.status_code == 401
    assert me_res.json()["error"]["code"] == "invalid_token"


async def test_auth_me_requires_auth(client: AsyncClient) -> None:
    me_res = await client.get("/api/auth/me")
    assert me_res.status_code == 401
    assert me_res.json()["detail"] == "Not authenticated"


async def test_auth_token_missing_subject(
    client: AsyncClient, settings: Settings
) -> None:
    expire = datetime.now(UTC) + timedelta(minutes=5)
    token = jwt.encode(
        {"exp": expire}, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM
    )
    res = await client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res.status_code == 401
    assert res.json()["error"]["code"] == "invalid_token"


async def test_auth_token_user_not_found(client: AsyncClient, settings: Settings) -> None:
    expire = datetime.now(UTC) + timedelta(minutes=5)
    token = jwt.encode(
        {"sub": "missing-user@example.com", "exp": expire},
        settings.JWT_SECRET,
        algorithm=settings.JWT_ALGORITHM,
    )
    res = await client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res.status_code == 401
    assert res.json()["error"]["code"] == "user_not_found"
