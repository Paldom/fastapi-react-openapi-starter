from __future__ import annotations

import uuid
from datetime import datetime
from typing import cast

from pydantic import BaseModel, ConfigDict, Field


class TodoCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    description: str = Field(min_length=1, max_length=500)


class TodoUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    description: str = Field(default=cast(str, None), min_length=1, max_length=500)
    is_completed: bool = Field(default=cast(bool, None))


class TodoRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    user_id: uuid.UUID
    description: str
    is_completed: bool
    created_at: datetime
    updated_at: datetime


class TodosPage(BaseModel):
    items: list[TodoRead]
    total: int
    limit: int
    offset: int
