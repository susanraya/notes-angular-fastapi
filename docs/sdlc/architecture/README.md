# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Overall architecture: a privacy-first Angular SPA runs all note CRUD, listing and real-time search in-browser, persisting to client-side IndexedDB; no note content ever reaches a server and there is no login.

Per EPIC-003, US-007 and NFR-003, note creation, viewing, editing, deletion, listing and real-time search run entirely in the browser and persist to IndexedDB. No accounts or authentication exist (NFR-007). The approved stack (FastAPI 0.115, PostgreSQL 16, AWS) is adopted and scaffolded but holds no note data in this MVP: FastAPI exposes only a minimal health/version endpoint and PostgreSQL stores no notes. The app is served as a static SPA on its own AWS origin, is free with no sign-up, and ships help/about content explaining the on-device, no-backup storage caveat.

**Related:** US-007

### ARCH-SPA · approved · source: architecture:component:spa

Angular Notes SPA (Angular 22) is the single component delivering the entire user-facing application.

Delivers the full app: responsive notes list, note view/editor, create/edit/delete with confirmation, real-time search, empty/no-results states, and help/about content. All business logic and UI run in the browser, with no server-side note processing.

**Related:** US-007

### ARCH-LOCALSTORE · approved · source: architecture:component:local_store

On-Device Note Store uses Browser IndexedDB (via Dexie) to persist all notes locally so they survive close/reopen on the same browser and device.

Supports querying for list ordering and text search for up to a few thousand notes. No data leaves the device. This is the sole persistence layer for note content in the MVP.

**Related:** US-007

### ARCH-API · approved · source: architecture:component:api

FastAPI Service (FastAPI 0.115) is an approved, scaffolded backend that intentionally holds no note data in this MVP.

Exposes only a minimal health/version endpoint. REST note APIs are explicitly out of scope per EPIC-003/NFR-003, since all note storage stays on-device.

### ARCH-DB · approved · source: architecture:component:db

PostgreSQL Database (PostgreSQL 16) is an approved, scaffolded relational database provisioned for the project but storing no note content.

It stores no note content in this MVP because all notes remain on-device per NFR-003. It exists as provisioned infrastructure for future use, not for current note storage.

### ARCH-CP-CREATE-EDIT · approved · source: architecture:critical_path:create_or_edit_note

Create/edit path: user types plain text; on leaving/saving, a non-empty note is written to IndexedDB with timestamps and a derived title from the first line.

Empty notes are discarded (AC-002). Editing updates content and last-edited time and refreshes the derived title (AC-004, AC-005).

**Related:** US-002, US-003

### ARCH-CP-LIST-SEARCH · approved · source: architecture:critical_path:list_and_search

List/search path: main screen loads notes ordered most-recently-edited-first, or shows an empty state if there are none; typing filters the list in real time.

Main screen loads all notes ordered most-recently-edited-first (AC-008) or shows an empty state (AC-009). As the user types, the list filters in real time to notes whose text matches (AC-010); clearing restores the full ordered list (AC-011); no match shows a no-results message (AC-012).

**Related:** US-004, US-005

### ARCH-CP-DELETE · approved · source: architecture:critical_path:delete_with_confirmation

Delete path: user triggers delete, confirms or cancels, and the note is removed from IndexedDB and the list only on confirmation.

On confirm, the note is removed from IndexedDB and the list (AC-006); on cancel, the note is retained (AC-007).

**Related:** US-006

### ARCH-ENTITY-NOTE · approved · source: architecture:entity:note

The sole data entity is a note, holding id, content, title, created_at and updated_at fields.

Fields: id, content, title, created_at, updated_at. Stored exclusively in client-side IndexedDB; title is derived from note content's first line per the create/edit critical path.

### ARCH-ENDPOINTS · approved · source: architecture:endpoints

The scaffolded FastAPI service exposes exactly two endpoints: health and version, for liveness and diagnostics only.

GET /health - Liveness/readiness check for the scaffolded FastAPI service. GET /version - Returns the deployed backend version for diagnostics. No note-related REST endpoints exist in this MVP.

### ARCH-DEPLOY · approved · source: architecture:deployment_nodes

Three deployment nodes: the Angular SPA as static assets on S3+CloudFront, a FastAPI health/version service on ECS Fargate, and PostgreSQL 16 on Amazon RDS.

notes-spa: Angular static SPA (S3 + CloudFront), static assets served over HTTPS. fastapi-service: FastAPI health/version service (ECS Fargate or single container), Python 3.12 / Uvicorn. postgres-db: PostgreSQL 16 (Amazon RDS).

### ARCH-TECH-FRONTEND · approved · source: architecture:technology:frontend

Frontend stack is Angular 22, chosen over React and Vue, to deliver the responsive SPA, note editor, list and real-time search.

RxJS drives live search filtering (NFR-001) and Angular's responsive layout serves desktop and mobile (US-009, NFR-004/005). Alternatives considered: React, Vue.

**Related:** US-004, US-005, US-009

### ARCH-TECH-BACKEND · approved · source: architecture:technology:backend

Backend stack is FastAPI 0.115, chosen over Flask and Express, scaffolded but limited to health/version endpoints in this MVP.

Note storage and REST note APIs are out of scope per EPIC-003/NFR-003. Alternatives considered: Flask, Express.

### ARCH-TECH-DB · approved · source: architecture:technology:database

Database stack is PostgreSQL 16, chosen over MySQL and SQLite, provisioned for the project but storing no note content.

NFR-003 requires notes to stay on-device in browser storage, so PostgreSQL stores no note content in this MVP. Alternatives considered: MySQL, SQLite.

### ARCH-TECH-CLOUD · approved · source: architecture:technology:cloud

Cloud provider is AWS, chosen over GCP and Azure, hosting both the static SPA and the FastAPI/RDS infrastructure.

Hosts the static SPA (S3 + CloudFront on its own origin) and the FastAPI/RDS infrastructure, all over HTTPS/TLS. Alternatives considered: GCP, Azure.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Angular Notes SPA | Angular 22 | Delivers the full app: responsive notes list, note view/editor, create/edit/delete with confirmation, real-time search, empty/no-results states, and help/about content. All business logic and UI run in the browser. | local_store |
| local_store | On-Device Note Store | Browser IndexedDB (via Dexie) | Persists all notes locally in the browser so they survive close/reopen on the same browser and device; supports querying for list ordering and text search for up to a few thousand notes. No data leaves the device. | — |
| api | FastAPI Service | FastAPI 0.115 | Approved and scaffolded backend. In this on-device MVP it exposes only a minimal health/version endpoint and intentionally holds no note data (REST note APIs are out of scope per EPIC-003/NFR-003). | db |
| db | PostgreSQL Database | PostgreSQL 16 | Approved and scaffolded relational database, provisioned for the project. It stores no note content in this MVP because all notes remain on-device per NFR-003. | — |

```mermaid
graph TD
  c_spa["Angular Notes SPA"]
  c_local_store["On-Device Note Store"]
  c_api["FastAPI Service"]
  c_db["PostgreSQL Database"]
  c_spa --> c_local_store
  c_api --> c_db
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Create or edit a note

User types plain text; on leaving/saving, a non-empty note is written to IndexedDB with created/updated timestamps, and the title is derived from the first line. Empty notes are discarded (AC-002). Editing updates content and last-edited time and refreshes the derived title (AC-004, AC-005).

- **Components:** spa, local_store
- **Modules:** note-editor.component, notes.service, note.model
- **Key functions:** saveNote(content), deriveTitle(content), isBlank(content), upsert(note)

```mermaid
sequenceDiagram
  participant U as User
  participant UI as Angular SPA
  participant DB as IndexedDB
  U->>UI: Type note text then leave or save
  UI->>UI: Check text is non-empty
  UI->>UI: Derive title from first line
  UI->>DB: put note with content and timestamps
  DB-->>UI: stored id
  UI->>UI: Refresh list ordered by updated_at desc
```

### List and real-time search

Main screen loads all notes ordered most-recently-edited-first (AC-008) or shows an empty state (AC-009). As the user types, the list filters in real time to notes whose text matches (AC-010); clearing restores the full ordered list (AC-011); no match shows a no-results message (AC-012).

- **Components:** spa, local_store
- **Modules:** notes-list.component, search-box.component, notes.service
- **Key functions:** listNotes(), searchNotes(term), orderByUpdatedDesc(notes)

```mermaid
sequenceDiagram
  participant U as User
  participant UI as Angular SPA
  participant DB as IndexedDB
  U->>UI: Type search term
  UI->>DB: query notes where content matches term
  DB-->>UI: matching notes
  UI->>UI: Render filtered list or no-results message
  U->>UI: Clear search term
  UI->>DB: list all notes
  DB-->>UI: all notes
  UI->>UI: Render full list ordered by updated_at desc
```

### Delete a note with confirmation

User triggers delete; on confirm the note is removed from IndexedDB and the list (AC-006); on cancel the note is retained (AC-007).

- **Components:** spa, local_store
- **Modules:** note-view.component, confirm-dialog.component, notes.service
- **Key functions:** requestDelete(id), confirmDelete(id), remove(id)

```mermaid
sequenceDiagram
  participant U as User
  participant UI as Angular SPA
  participant DB as IndexedDB
  U->>UI: Trigger delete
  UI->>U: Ask to confirm deletion
  U->>UI: Confirm
  UI->>DB: delete note by id
  DB-->>UI: ok
  UI->>UI: Remove from list
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| notes-spa | Angular static SPA (S3 + CloudFront) | Static assets served over HTTPS | CDN edge caching, no app servers | dev |
| fastapi-service | FastAPI health/version service (ECS Fargate or single container) | Python 3.12 / Uvicorn | Single small task (no note load) | dev |
| postgres-db | PostgreSQL 16 (Amazon RDS) | PostgreSQL 16 | Single small instance (no note data) | dev |

| Source | Target | Protocol |
|---|---|---|
| notes-spa | fastapi-service | HTTPS (health/version only) |
| fastapi-service | postgres-db | PostgreSQL/TLS |

```mermaid
graph LR
  n_notes_spa["notes-spa<br/>Angular static SPA (S3 + CloudFront)"]
  n_fastapi_service["fastapi-service<br/>FastAPI health/version service (ECS Fargate or single container)"]
  n_postgres_db["postgres-db<br/>PostgreSQL 16 (Amazon RDS)"]
  n_notes_spa -->|"HTTPS (health/version only)"| n_fastapi_service
  n_fastapi_service -->|"PostgreSQL/TLS"| n_postgres_db
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Angular 22 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
