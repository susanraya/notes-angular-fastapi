<!-- sdlc:auto:start adr -->
# ADR-0001: Use Angular 22 for Frontend

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Angular 22
- React
- Vue

## Decision Outcome

Chosen option: Angular 22, because Approved stack. Delivers the full responsive SPA, note editor, list and real-time search; RxJS drives live search filtering (NFR-001) and Angular's responsive layout serves desktop and mobile (US-009, NFR-004/005).

## Consequences

All logic ships to the browser; heavier initial bundle than a tiny vanilla app, but gives structure and maintainability for the CRUD/search screens.
<!-- sdlc:auto:end adr -->