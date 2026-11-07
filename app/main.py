# Forward import for tests
# This file re-exports the FastAPI application defined in the actual backend package.
# It allows `from app.main import app` to work without altering PYTHONPATH.

import importlib.util
import os

# Dynamically load the actual FastAPI application from the backend package.
_backend_main_path = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "backend", "app", "main.py")
)
spec = importlib.util.spec_from_file_location("backend.app.main", _backend_main_path)
backend_main = importlib.util.module_from_spec(spec)
spec.loader.exec_module(backend_main)

# Re-export the FastAPI app instance expected by tests.
app = backend_main.app  # noqa: F401

