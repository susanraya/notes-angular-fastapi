# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| notes-spa | Angular static SPA (S3 + CloudFront) | Static assets served over HTTPS | CDN edge caching, no app servers | dev |
| fastapi-service | FastAPI health/version service (ECS Fargate or single container) | Python 3.12 / Uvicorn | Single small task (no note load) | dev |
| postgres-db | PostgreSQL 16 (Amazon RDS) | PostgreSQL 16 | Single small instance (no note data) | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_notes_spa["notes-spa<br/>Angular static SPA (S3 + CloudFront)"]
  n_fastapi_service["fastapi-service<br/>FastAPI health/version service (ECS Fargate or single container)"]
  n_postgres_db["postgres-db<br/>PostgreSQL 16 (Amazon RDS)"]
  n_notes_spa -->|"HTTPS (health/version only)"| n_fastapi_service
  n_fastapi_service -->|"PostgreSQL/TLS"| n_postgres_db
```
<!-- sdlc:auto:end topology -->
