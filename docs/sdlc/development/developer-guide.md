# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `3820b4a` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This repo is a generated notes app with two independently runnable pieces: an Angular 22 (Analog/Vite) frontend whose screens were approved and currently run against seeded sample data, and a FastAPI 0.115 backend that so far only ships a health check plus a scaffolded auth flow (login/me) backed by SQLAlchemy models and Alembic migrations against PostgreSQL (SQLite by default locally). The frontend calls the backend through a generated OpenAPI client (`npm run gen:api`), and CORS/origin, session-token and API-base-URL wiring are already in place for when more endpoints are implemented.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for Angular 22 / Vite tooling)
- Python 3.12
- PostgreSQL 16 (required for backend tests and for parity with deployment; SQLite is the local default)
- Docker and Docker Compose (optional, to run the PostgreSQL service via docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. git clone <repo> && cd notes-angular-fastapi
2. cd frontend && npm install
3. cd ../backend && pip install -r requirements.txt
4. (optional, for Postgres) from the repo root: docker-compose up -d db
5. (optional) set DATABASE_URL to point at PostgreSQL instead of the SQLite default, and set ALLOWED_ORIGINS if the frontend runs on a non-default origin
6. cd backend && uvicorn app.main:app --reload
7. cd frontend && npm run dev
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Vite/Analog dev server for the Angular app |
| frontend build | `npm run build` | Ahead-of-time compiles and bundles the Angular app |
| frontend preview | `npm run preview` | Serves the production build locally |
| gen:api | `npm run gen:api` | Exports the backend's OpenAPI spec and regenerates frontend/src/api/schema.ts |
| backend dev | `uvicorn app.main:app --reload` | Runs the FastAPI app locally with auto-reload (run from backend/) |
| db up | `docker-compose up -d db` | Starts a PostgreSQL 16 container for local/integration use |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `backend/app` | FastAPI application: entrypoint (main.py), auth, SQLAlchemy models, Pydantic schemas, database session handling, routers |
| `backend/alembic` | Alembic migration environment and versioned schema migrations run automatically on app startup |
| `backend/scripts` | Helper scripts: exporting the OpenAPI spec and a smoke test |
| `backend/tests` | Pytest suite, split into integration and unit tests |
| `frontend/src` | Angular/Analog application source: screens, shared lib (ui, icons, navigation, screen base), generated API client |
| `frontend/e2e` | Playwright end-to-end specs and support helpers |
| `.devcontainer` | VS Code devcontainer configuration for a consistent dev environment |
| `.quorq` | Platform handoff metadata for the Quorq AI SDLC tooling |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend: one router per architecture component, one route per spec'd endpoint; unimplemented routes return a typed StubResponse rather than erroring
- All Pydantic models inherit ApiModel so JSON uses camelCase while Python stays snake_case
- Database schema is managed solely through Alembic migrations (alembic/versions/), never via create_all; the app runs migrations on startup
- Backend defaults to SQLite locally; DATABASE_URL env var switches to PostgreSQL for tests/deployment
- Frontend: one component per approved screen under src/screens/, sharing src/lib/ui.ts, icons.ts and screen-base.ts; all API calls go through the generated client in src/api/client.ts, never raw fetch
- Session token handling (src/lib/api.ts) stores the bearer token in localStorage and sends it ahead of the shared project bearer
- Linting/formatting gates: ESLint + Prettier on the frontend, ruff check/format on the backend
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit | `npm run test` | Runs Vitest component tests (TestBed) colocated with components |
| frontend e2e | `npm run test:e2e` | Runs Playwright acceptance tests from frontend/e2e, building/serving the app locally unless E2E_BASE_URL is set |
| frontend e2e browser install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs |
| backend tests | `pytest` | Runs the integration/unit pytest suite from backend/ (requires PostgreSQL; see TESTING.md) |
| backend lint | `ruff check .` | Lints the backend code |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Backend tests fail or hang against the default SQLite database | Point DATABASE_URL at a running PostgreSQL 16 instance (e.g. via docker-compose up -d db) before running pytest, per TESTING.md |
| Frontend requests to the API are blocked by CORS | Ensure the backend's ALLOWED_ORIGINS env var includes the frontend's dev origin (defaults to http://localhost:5173/127.0.0.1:5173 when unset) |
| App fails to start with 'alembic.ini is missing' | Run the app from a checkout where alembic.ini and alembic/ sit beside app/ (the Dockerfile copies both into the image) |
| Frontend API client is out of date after a backend schema change | Run npm run gen:api from frontend/ to re-export the OpenAPI spec and regenerate src/api/schema.ts |
<!-- sdlc:auto:end troubleshooting -->
