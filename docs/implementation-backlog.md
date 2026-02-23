# Nexus Work OS Implementation Backlog (Jira-Ready)

## Conventions
- Story points: 1, 2, 3, 5, 8, 13
- Priority: P0 (critical), P1 (high), P2 (medium)
- Status: Ready

## EPIC NX-PLAT-01: Platform Stabilization (Phase 0)

- NX-101 (P0, 5pt) Normalize backend source layout under `src/` and align runtime scripts.
  - AC: `npm run start` resolves `src/server.js`; all imported route/service modules load.
  - Depends on: none
- NX-102 (P0, 3pt) Add baseline middleware package (`authenticate`, token refresh helpers, RBAC helpers).
  - AC: auth-protected routes validate bearer token + Redis session.
  - Depends on: NX-101
- NX-103 (P0, 5pt) Wire route modules for auth, projects, tasks, docs, team, storage, configs, calendar, ai, sync, notifications, integrations.
  - AC: server boots with all API mounts and `/health` responds.
  - Depends on: NX-101
- NX-104 (P1, 3pt) Add smoke test script for server boot + `/health` degraded/healthy states.
  - AC: CI/local command verifies server starts and health endpoint responds.
  - Depends on: NX-103

## EPIC NX-SEC-02: Security & Tenancy Hardening

- NX-201 (P0, 8pt) Enforce workspace/project scoping on all list/get/update/delete queries.
- NX-202 (P0, 5pt) Central RBAC policy middleware by route and action.
- NX-203 (P1, 5pt) Session persistence in `sessions` table + Redis token index consistency.
- NX-204 (P1, 3pt) Secrets hardening: fail-fast for weak defaults (`JWT_SECRET`, `VAULT_KEY`).
- NX-205 (P1, 3pt) Expand audit logging coverage for mutable endpoints.

## EPIC NX-TASK-03: Task & Planning GA

- NX-301 (P0, 8pt) Complete dependency/blocker CRUD endpoints and validation.
- NX-302 (P1, 5pt) Workload/capacity query endpoints by assignee and sprint.
- NX-303 (P1, 5pt) Burndown/velocity analytics endpoints.
- NX-304 (P1, 8pt) Deadline conflict detection and scheduling suggestions API.

## EPIC NX-AI-04: Assistant v1 GA

- NX-401 (P0, 5pt) Guardrailed AI action executor with allowlist + dry-run mode.
- NX-402 (P1, 5pt) Semantic search endpoint (tasks/docs/projects) with ranking.
- NX-403 (P1, 8pt) AI assistant panel backend contract (history, suggestions, summaries).
- NX-404 (P2, 8pt) Voice mode lifecycle (STT/TTS session state + ambient mode controls).

## EPIC NX-INT-05: Integrations Bus

- NX-501 (P0, 5pt) Integrations connection registry API (connect/disconnect/list).
- NX-502 (P1, 8pt) Canonical task mapping engine and field mapping config model.
- NX-503 (P1, 8pt) Webhook ingestion + signature validation pipeline.
- NX-504 (P1, 13pt) Jira + Linear bidirectional sync MVP.

## EPIC NX-COLLAB-06: Realtime Collaboration

- NX-601 (P1, 8pt) Document CRDT adapter (Yjs) and op persistence.
- NX-602 (P1, 5pt) Presence/session telemetry and "viewing now" API.
- NX-603 (P2, 8pt) Mentions + reactions + notification routing.

## Suggested First 2 Sprints

### Sprint A (Platform bootstrap)
- NX-101, NX-102, NX-103, NX-501

### Sprint B (Hardening + planning base)
- NX-104, NX-201, NX-202, NX-301, NX-302
