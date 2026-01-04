from __future__ import annotations

import uuid

from pydantic import BaseModel, ConfigDict, Field, field_validator

TASKS_MAX_LIMIT = 1000


class TaskCreate(BaseModel):
    description: str = Field(min_length=1, max_length=500, pattern=r"\S")

    @field_validator("description", mode="before")
    @classmethod
    def strip_description(cls, value: str) -> str:
        if isinstance(value, str):
            value = value.strip()
        if not value:
            raise ValueError("Description cannot be empty")
        return value


class TaskUpdate(BaseModel):
    completed: bool


class TaskRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    description: str
    completed: bool
