# Shim package to expose the backend "app" as a top-level import for tests and scripts.
# This file makes `import app` resolve to the actual application package located at
# `backend/app`. It inserts the real package directory into this namespace package's
# search path.
import os
import sys

# Determine the absolute path to the real backend app package.
_current_dir = os.path.abspath(os.path.dirname(__file__))
_backend_app_path = os.path.abspath(os.path.join(_current_dir, "..", "backend", "app"))

# Guard against duplicate entries.
if _backend_app_path not in sys.path:
    sys.path.insert(0, _backend_app_path)

# Extend this namespace package's __path__ so submodules like `app.main` can be found.
if os.path.isdir(_backend_app_path):
    __path__.append(_backend_app_path)
