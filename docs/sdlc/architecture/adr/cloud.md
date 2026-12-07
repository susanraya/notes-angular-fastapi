<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-07

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- GCP
- Azure

## Decision Outcome

Chosen option: AWS, because Approved stack. Hosts the static SPA (S3 + CloudFront on its own origin) and the FastAPI/RDS infrastructure, all over HTTPS/TLS.

## Consequences

Standard AWS operational overhead; chosen to match the approved cloud exactly.
<!-- sdlc:auto:end adr -->