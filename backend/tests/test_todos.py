from __future__ import annotations

import asyncio
import uuid
from datetime import datetime

from httpx import AsyncClient


async def _create_user(client: AsyncClient, *, email: str, password: str) -> None:
    res = await client.post("/api/users", json={"email": email, "password": password})
    assert res.status_code == 201, res.text


async def _auth_header(client: AsyncClient, *, email: str, password: str) -> dict[str, str]:
    token_res = await client.post("/api/auth/token", data={"username": email, "password": password})
    assert token_res.status_code == 200, token_res.text
    token = token_res.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


async def _create_user_and_headers(client: AsyncClient) -> dict[str, str]:
    email = f"todo-{uuid.uuid4()}@example.com"
    password = "SuperSecret123"
    await _create_user(client, email=email, password=password)
    return await _auth_header(client, email=email, password=password)


async def _create_todo(
    client: AsyncClient, headers: dict[str, str], description: str
) -> dict[str, str]:
    res = await client.post("/api/todos", json={"description": description}, headers=headers)
    assert res.status_code == 201, res.text
    return res.json()


def _parse_timestamp(value: str) -> datetime:
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


async def test_create_and_list_todos_in_order(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)

    first = await _create_todo(client, headers, "Write tests")
    await asyncio.sleep(0.01)
    second = await _create_todo(client, headers, "Ship release")

    list_res = await client.get("/api/todos", headers=headers)
    assert list_res.status_code == 200, list_res.text
    payload = list_res.json()
    assert payload["total"] == 2
    assert payload["limit"] == 100
    assert payload["offset"] == 0

    items = payload["items"]
    assert [item["id"] for item in items] == [second["id"], first["id"]]
    assert _parse_timestamp(items[0]["created_at"]) >= _parse_timestamp(items[1]["created_at"])


async def test_create_todo_requires_description(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)

    res = await client.post("/api/todos", json={"description": ""}, headers=headers)
    assert res.status_code == 422


async def test_create_todo_rejects_long_description(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)

    res = await client.post("/api/todos", json={"description": "a" * 501}, headers=headers)
    assert res.status_code == 422


async def test_create_todo_trims_and_accepts_special_characters(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)

    res = await client.post(
        "/api/todos",
        json={"description": "  Schedule launch 🚀 #1  "},
        headers=headers,
    )
    assert res.status_code == 201, res.text
    payload = res.json()
    assert payload["description"] == "Schedule launch 🚀 #1"


async def test_toggle_todo_completion(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)
    todo = await _create_todo(client, headers, "Toggle me")

    complete_res = await client.patch(
        f"/api/todos/{todo['id']}", json={"is_completed": True}, headers=headers
    )
    assert complete_res.status_code == 200, complete_res.text
    assert complete_res.json()["is_completed"] is True

    reopen_res = await client.patch(
        f"/api/todos/{todo['id']}", json={"is_completed": False}, headers=headers
    )
    assert reopen_res.status_code == 200, reopen_res.text
    assert reopen_res.json()["is_completed"] is False


async def test_update_todo_validation(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)
    todo = await _create_todo(client, headers, "Needs validation")

    res = await client.patch(
        f"/api/todos/{todo['id']}", json={"description": ""}, headers=headers
    )
    assert res.status_code == 422


async def test_update_todo_rejects_long_description(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)
    todo = await _create_todo(client, headers, "Needs trimming")

    res = await client.patch(
        f"/api/todos/{todo['id']}", json={"description": "a" * 501}, headers=headers
    )
    assert res.status_code == 422


async def test_update_todo_description_persists(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)
    todo = await _create_todo(client, headers, "Original")

    update_res = await client.patch(
        f"/api/todos/{todo['id']}",
        json={"description": "Updated description"},
        headers=headers,
    )
    assert update_res.status_code == 200, update_res.text
    assert update_res.json()["description"] == "Updated description"

    get_res = await client.get(f"/api/todos/{todo['id']}", headers=headers)
    assert get_res.status_code == 200, get_res.text
    assert get_res.json()["description"] == "Updated description"


async def test_delete_todo_removes_from_list(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)
    todo = await _create_todo(client, headers, "Remove me")

    delete_res = await client.delete(f"/api/todos/{todo['id']}", headers=headers)
    assert delete_res.status_code == 204

    list_res = await client.get("/api/todos", headers=headers)
    assert list_res.status_code == 200, list_res.text
    payload = list_res.json()
    assert payload["total"] == 0
    assert all(item["id"] != todo["id"] for item in payload["items"])


async def test_deleted_todo_returns_not_found(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)
    todo = await _create_todo(client, headers, "Remove me later")

    delete_res = await client.delete(f"/api/todos/{todo['id']}", headers=headers)
    assert delete_res.status_code == 204

    get_res = await client.get(f"/api/todos/{todo['id']}", headers=headers)
    assert get_res.status_code == 404
    assert get_res.json()["error"]["code"] == "todo_not_found"


async def test_todo_forbidden_for_other_user(client: AsyncClient) -> None:
    headers_owner = await _create_user_and_headers(client)
    headers_other = await _create_user_and_headers(client)
    todo = await _create_todo(client, headers_owner, "Private task")

    res = await client.get(f"/api/todos/{todo['id']}", headers=headers_other)
    assert res.status_code == 403
    assert res.json()["error"]["code"] == "todo_forbidden"


async def test_list_todos_is_scoped_to_user(client: AsyncClient) -> None:
    headers_owner = await _create_user_and_headers(client)
    headers_other = await _create_user_and_headers(client)

    owner_todo = await _create_todo(client, headers_owner, "Owner task")
    other_todo = await _create_todo(client, headers_other, "Other task")

    owner_list = await client.get("/api/todos", headers=headers_owner)
    assert owner_list.status_code == 200, owner_list.text
    owner_payload = owner_list.json()
    assert owner_payload["total"] == 1
    assert [item["id"] for item in owner_payload["items"]] == [owner_todo["id"]]

    other_list = await client.get("/api/todos", headers=headers_other)
    assert other_list.status_code == 200, other_list.text
    other_payload = other_list.json()
    assert other_payload["total"] == 1
    assert [item["id"] for item in other_payload["items"]] == [other_todo["id"]]


async def test_todo_not_found(client: AsyncClient) -> None:
    headers = await _create_user_and_headers(client)
    missing_id = str(uuid.uuid4())

    res = await client.get(f"/api/todos/{missing_id}", headers=headers)
    assert res.status_code == 404
    assert res.json()["error"]["code"] == "todo_not_found"
