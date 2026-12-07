# Data Model

<!-- sdlc:auto:start entities -->
### note

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| content | text | False | — | False |
| title | text | False | — | False |
| created_at | timestamp | False | — | False |
| updated_at | timestamp | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
_No relationships recorded._
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  note {
    uuid id PK
    text content
    text title
    timestamp created_at
    timestamp updated_at
  }
```
<!-- sdlc:auto:end er-diagram -->
