from __future__ import annotations

import uuid

import pytest
from httpx import AsyncClient


async def _auth_header(client: AsyncClient, *, email: str, password: str) -> dict[str, str]:
    token_res = await client.post("/api/auth/token", data={"username": email, "password": password})
    assert token_res.status_code == 200, token_res.text
    token = token_res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


async def _create_user(
    client: AsyncClient, *, email: str, password: str | None = None
) -> dict[str, object]:
    if password is None:
        password = "SuperSecret123"
    create_res = await client.post("/api/users", json={"email": email, "password": password})
    assert create_res.status_code == 201, create_res.text
    return create_res.json()


async def test_create_and_get_user(client: AsyncClient) -> None:
    email = f"user-{uuid.uuid4()}@example.com"

    created = await _create_user(client, email=email)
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

    await _create_user(client, email=email)

    res2 = await client.post("/api/users", json={"email": email, "password": "AnotherSecret456"})
    assert res2.status_code == 409
    assert res2.json()["error"]["code"] == "user_email_exists"


async def test_get_user_not_found(client: AsyncClient) -> None:
    email = f"auth-{uuid.uuid4()}@example.com"
    password = "SuperSecret123"
    await _create_user(client, email=email, password=password)
    headers = await _auth_header(client, email=email, password=password)

    fake_id = str(uuid.uuid4())
    res = await client.get(f"/api/users/{fake_id}", headers=headers)
    assert res.status_code == 404
    assert res.json()["error"]["code"] == "user_not_found"


async def test_list_users(client: AsyncClient) -> None:
    email = f"list-{uuid.uuid4()}@example.com"
    password = "SuperSecret123"
    await _create_user(client, email=email, password=password)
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


async def test_create_user_invalid_email(client: AsyncClient) -> None:
    res = await client.post(
        "/api/users", json={"email": "not-an-email", "password": "SuperSecret123"}
    )
    assert res.status_code == 422
    detail = res.json()["detail"]
    assert any(error["loc"][-1] == "email" for error in detail)


async def test_create_user_short_password(client: AsyncClient) -> None:
    res = await client.post("/api/users", json={"email": "short@example.com", "password": "short"})
    assert res.status_code == 422
    detail = res.json()["detail"]
    assert any(error["loc"][-1] == "password" for error in detail)


async def test_create_user_long_password(client: AsyncClient) -> None:
    res = await client.post("/api/users", json={"email": "long@example.com", "password": "a" * 129})
    assert res.status_code == 422
    detail = res.json()["detail"]
    assert any(error["loc"][-1] == "password" for error in detail)


async def test_list_users_requires_auth(client: AsyncClient) -> None:
    res = await client.get("/api/users")
    assert res.status_code == 401
    assert res.json()["detail"] == "Not authenticated"


async def test_get_user_requires_auth(client: AsyncClient) -> None:
    created = await _create_user(
        client, email=f"noauth-{uuid.uuid4()}@example.com", password="SuperSecret123"
    )
    res = await client.get(f"/api/users/{created['id']}")
    assert res.status_code == 401
    assert res.json()["detail"] == "Not authenticated"


async def test_list_users_pagination(client: AsyncClient) -> None:
    emails = [
        f"page-{uuid.uuid4()}@example.com",
        f"page-{uuid.uuid4()}@example.com",
        f"page-{uuid.uuid4()}@example.com",
    ]
    for email in emails:
        await _create_user(client, email=email, password="SuperSecret123")

    headers = await _auth_header(client, email=emails[0], password="SuperSecret123")
    res = await client.get("/api/users?limit=1&offset=1", headers=headers)
    assert res.status_code == 200, res.text
    payload = res.json()
    assert payload["limit"] == 1
    assert payload["offset"] == 1
    assert payload["total"] == len(emails)
    assert len(payload["items"]) == 1
    assert payload["items"][0]["email"] in set(emails)


async def test_get_user_invalid_uuid(client: AsyncClient) -> None:
    email = f"invalid-uuid-{uuid.uuid4()}@example.com"
    password = "SuperSecret123"
    await _create_user(client, email=email, password=password)
    headers = await _auth_header(client, email=email, password=password)

    res = await client.get("/api/users/not-a-uuid", headers=headers)
    assert res.status_code == 422
    detail = res.json()["detail"]
    assert any(error["loc"][-1] == "user_id" for error in detail)


@pytest.mark.parametrize(
    ("query", "field"),
    [
        ("limit=0", "limit"),
        ("limit=1001", "limit"),
        ("offset=-1", "offset"),
    ],
)
async def test_list_users_validation(client: AsyncClient, query: str, field: str) -> None:
    email = f"valid-{uuid.uuid4()}@example.com"
    await _create_user(client, email=email, password="SuperSecret123")
    headers = await _auth_header(client, email=email, password="SuperSecret123")

    res = await client.get(f"/api/users?{query}", headers=headers)
    assert res.status_code == 422
    detail = res.json()["detail"]
    assert any(error["loc"][-1] == field for error in detail)
