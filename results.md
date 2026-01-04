# Documentation Updates

This report summarizes the documentation changes made to incorporate the ToDo List feature.

## README.md

- Added a new entry under the "Features" section:
  - "**ToDo List**: A simple ToDo list application with create, read, update (mark complete), and delete functionality."
- Extended the "API Endpoints" table to include the following ToDo list related endpoints:
  - `GET /api/tasks`: List tasks
  - `POST /api/tasks`: Create a new task
  - `PATCH /api/tasks/{task_id}`: Update a task (e.g., mark as complete)
  - `DELETE /api/tasks/{task_id}`: Delete a task

## Justification

These updates ensure that the project's documentation accurately reflects the newly implemented ToDo List feature, providing users with clear information on its functionality and how to interact with its API. The changes maintain consistency with existing documentation style and content.