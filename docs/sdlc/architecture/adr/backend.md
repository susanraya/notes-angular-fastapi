<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Flask
- Express

## Decision Outcome

Chosen option: FastAPI 0.115, because Approved stack, scaffolded at version 0.115. In this on-device MVP it hosts only health/version endpoints since note storage and REST note APIs are out of scope per EPIC-003/NFR-003.

## Consequences

The backend is provisioned but carries no note workload in this MVP; it exists to honour the approved/scaffolded stack and to host any future server features.
<!-- sdlc:auto:end adr -->