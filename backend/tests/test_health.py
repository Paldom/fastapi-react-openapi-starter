from __future__ import annotations

from httpx import AsyncClient


async def test_health_live(client: AsyncClient) -> None:
    res = await client.get("/api/health/live")
    assert res.status_code == 200
    assert res.json() == {"status": "ok"}


async def test_health_ready(client: AsyncClient) -> None:
    res = await client.get("/api/health/ready")
    assert res.status_code == 200
    assert res.json() == {"status": "ok"}
