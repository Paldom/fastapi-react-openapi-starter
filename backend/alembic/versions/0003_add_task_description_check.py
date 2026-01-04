"""Add non-empty task description check constraint.

Revision ID: 0003_add_task_description_check
Revises: 0002_create_tasks
Create Date: 2026-01-04 00:00:00.000000

"""

from __future__ import annotations

from alembic import op

revision = "0003_add_task_description_check"
down_revision = "0002_create_tasks"
branch_labels = None
depends_on = None


CHECK_NAME = "ck_tasks_description_nonempty"


def upgrade() -> None:
    op.execute(
        "ALTER TABLE tasks "
        f"ADD CONSTRAINT {CHECK_NAME} "
        "CHECK (char_length(btrim(description)) > 0) "
        "NOT VALID"
    )
    op.execute(f"ALTER TABLE tasks VALIDATE CONSTRAINT {CHECK_NAME}")


def downgrade() -> None:
    op.drop_constraint(CHECK_NAME, "tasks", type_="check")
