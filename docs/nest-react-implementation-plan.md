# NestJS + React Implementation Against Nexus Taxonomy

## Delivered in this iteration

### Backend (`nestjs-api/`)
- NestJS modular architecture with API prefix `/api`.
- Modules aligned to taxonomy domains:
  - `auth`, `projects`, `tasks`, `documents`, `calendar`, `ai`, `integrations`, `notifications`, `sync`, `configs`, `health`.
- Implemented MVP endpoints:
  - Auth register/login.
  - Project list/create.
  - Task list/create.
  - Documents list.
  - Calendar events + schedule-from-text stub.
  - AI chat + suggestions stubs.
  - Integrations list/connect/sync stub.
  - Notifications list.
  - Sync state.
  - Configs list.

### Frontend (`react-app/`)
- React app with routed modules matching taxonomy navigation:
  - Overview, Projects, Tasks, Documents, Team, Storage, Configs, Deploy, Settings, AI Assistant.
- API layer points to Nest backend `/api`.
- Dynamic pages wired to Projects, Tasks, Documents, AI Suggestions endpoints.

## What this means for the tasklist
- You now have a clean foundation for implementing the full roadmap in phased slices.
- Existing monolithic prototype can be migrated endpoint-by-endpoint into these modules.

## Next build slices (recommended order)
1. Add persistence layer (PostgreSQL + Prisma/TypeORM) and migrate schema.
2. Implement JWT auth guards + RBAC + workspace scoping.
3. Expand Tasks domain (hierarchy, dependencies, comments, timers, sprints).
4. Add Integrations Bus (oauth vault, webhook ingest, queue workers).
5. Add AI action execution with tool permissions and audit log.
6. Add realtime collaboration with WebSocket gateway + CRDT integration.
