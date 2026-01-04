from __future__ import annotations

from httpx import AsyncClient


async def test_create_and_list_tasks_in_order(client: AsyncClient) -> None:
    first_res = await client.post("/api/tasks", json={"description": " Buy groceries "})
    assert first_res.status_code == 201, first_res.text
    first_task = first_res.json()
    assert first_task["description"] == "Buy groceries"
    assert first_task["completed"] is False

    second_res = await client.post("/api/tasks", json={"description": "Call mom"})
    assert second_res.status_code == 201, second_res.text
    second_task = second_res.json()

    list_res = await client.get("/api/tasks")
    assert list_res.status_code == 200, list_res.text
    tasks = list_res.json()
    assert len(tasks) == 2
    assert tasks[0]["id"] == first_task["id"]
    assert tasks[1]["id"] == second_task["id"]


async def test_update_task_completion(client: AsyncClient) -> None:
    create_res = await client.post("/api/tasks", json={"description": "Walk the dog"})
    assert create_res.status_code == 201, create_res.text
    task_id = create_res.json()["id"]

    update_res = await client.patch(f"/api/tasks/{task_id}", json={"completed": True})
    assert update_res.status_code == 200, update_res.text
    updated = update_res.json()
    assert updated["id"] == task_id
    assert updated["completed"] is True


async def test_delete_task(client: AsyncClient) -> None:
    create_res = await client.post("/api/tasks", json={"description": "Call mom"})
    assert create_res.status_code == 201, create_res.text
    task_id = create_res.json()["id"]

    delete_res = await client.delete(f"/api/tasks/{task_id}")
    assert delete_res.status_code == 204, delete_res.text

    list_res = await client.get("/api/tasks")
    assert list_res.status_code == 200, list_res.text
    assert list_res.json() == []


async def test_reject_empty_task_description(client: AsyncClient) -> None:
    res = await client.post("/api/tasks", json={"description": "   "})
    assert res.status_code == 422, res.text
