from __future__ import annotations

import uuid

from httpx import AsyncClient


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


async def test_auth_invalid_token(client: AsyncClient) -> None:
    """Test accessing protected endpoint with invalid token."""
    me_res = await client.get("/api/auth/me", headers={"Authorization": "Bearer invalid-token"})
    assert me_res.status_code == 401
    assert me_res.json()["error"]["code"] == "invalid_token"
