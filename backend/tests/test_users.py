from __future__ import annotations

import uuid

from httpx import AsyncClient


async def _auth_header(client: AsyncClient, *, email: str, password: str) -> dict[str, str]:
    token_res = await client.post("/api/auth/token", data={"username": email, "password": password})
    assert token_res.status_code == 200, token_res.text
    token = token_res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


async def test_create_and_get_user(client: AsyncClient) -> None:
    email = f"user-{uuid.uuid4()}@example.com"

    create_res = await client.post(
        "/api/users", json={"email": email, "password": "SuperSecret123"}
    )
    assert create_res.status_code == 201, create_res.text
    created = create_res.json()
    assert created["email"] == email
    assert "id" in created

    user_id = created["id"]

    # Authenticate as the created user to fetch profile
    headers = await _auth_header(client, email=email, password="SuperSecret123")

    get_res = await client.get(f"/api/users/{user_id}", headers=headers)
    assert get_res.status_code == 200, get_res.text
    fetched = get_res.json()
    assert fetched["id"] == user_id
    assert fetched["email"] == email


async def test_create_user_duplicate_email(client: AsyncClient) -> None:
    email = f"duplicate-{uuid.uuid4()}@example.com"

    res1 = await client.post("/api/users", json={"email": email, "password": "SuperSecret123"})
    assert res1.status_code == 201

    res2 = await client.post("/api/users", json={"email": email, "password": "AnotherSecret456"})
    assert res2.status_code == 409
    assert res2.json()["error"]["code"] == "user_email_exists"


async def test_get_user_not_found(client: AsyncClient) -> None:
    email = f"auth-{uuid.uuid4()}@example.com"
    password = "SuperSecret123"
    await client.post("/api/users", json={"email": email, "password": password})
    headers = await _auth_header(client, email=email, password=password)

    fake_id = str(uuid.uuid4())
    res = await client.get(f"/api/users/{fake_id}", headers=headers)
    assert res.status_code == 404
    assert res.json()["error"]["code"] == "user_not_found"


async def test_list_users(client: AsyncClient) -> None:
    email = f"list-{uuid.uuid4()}@example.com"
    password = "SuperSecret123"
    await client.post("/api/users", json={"email": email, "password": password})
    headers = await _auth_header(client, email=email, password=password)

    res = await client.get("/api/users", headers=headers)
    assert res.status_code == 200
    data = res.json()
    assert "items" in data
    assert "total" in data
    assert "limit" in data
    assert "offset" in data
    assert isinstance(data["items"], list)
    assert data["total"] >= 1
