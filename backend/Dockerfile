# syntax=docker/dockerfile:1

FROM python:3.12-slim AS base
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
WORKDIR /app/backend
RUN python -m pip install -U pip

FROM base AS dev
COPY backend/ /app/backend
RUN pip install -e ".[dev]"
CMD ["uvicorn", "fastapi_react_openapi_starter.main:app", "--host", "0.0.0.0", "--port", "3000", "--reload"]

FROM base AS prod
COPY backend/ /app/backend
RUN pip install .
CMD ["uvicorn", "fastapi_react_openapi_starter.main:app", "--host", "0.0.0.0", "--port", "3000"]
