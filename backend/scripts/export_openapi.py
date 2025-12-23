#!/usr/bin/env python3
"""Export OpenAPI schema to openapi/openapi.json."""

from __future__ import annotations

import json
import sys
from pathlib import Path

# Add backend/src to path for imports
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "src"))

from fastapi_react_openapi_starter.core.config import get_settings
from fastapi_react_openapi_starter.main import build_api_app


def main() -> None:
    settings = get_settings()
    api_app = build_api_app(settings)
    spec = api_app.openapi()

    repo_root = Path(__file__).resolve().parents[2]
    out_file = repo_root / "openapi" / "openapi.json"
    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text(json.dumps(spec, indent=2, sort_keys=True) + "\n", encoding="utf-8")

    print(f"Wrote {out_file}")


if __name__ == "__main__":
    main()
