# syntax=docker/dockerfile:1

FROM node:24-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend ./
RUN npm run build

FROM python:3.12-slim AS backend
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
WORKDIR /app/backend

COPY backend/ ./
RUN python -m pip install -U pip && pip install .

# Copy frontend build to backend/static (served by FastAPI when SERVE_STATIC=true)
RUN mkdir -p /app/backend/static
COPY --from=frontend-build /app/frontend/dist/ /app/backend/static/

EXPOSE 3000
CMD ["uvicorn", "fastapi_react_openapi_starter.main:app", "--host", "0.0.0.0", "--port", "3000"]
