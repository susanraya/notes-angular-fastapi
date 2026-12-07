<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because Approved stack, scaffolded at version 16. Provisioned for the project; it stores no note content because NFR-003 requires notes to stay on-device in browser storage.

## Consequences

An idle managed database adds cost without data in this MVP; retained strictly to match the approved stack.
<!-- sdlc:auto:end adr -->