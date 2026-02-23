-- ============================================================
-- Nexus Work OS — Complete PostgreSQL Database Schema
-- Run: psql -U nexus -d nexus_os -f schema.sql
-- ============================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- fuzzy/full-text search

-- ============================================================
-- IDENTITY & AUTH
-- ============================================================

CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         TEXT UNIQUE NOT NULL,
  display_name  TEXT NOT NULL,
  avatar_url    TEXT,
  role          TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('owner','admin','member','guest','viewer')),
  mfa_secret    TEXT,
  mfa_enabled   BOOLEAN DEFAULT false,
  preferences   JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW(),
  last_seen_at  TIMESTAMPTZ
);

CREATE TABLE sessions (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  token_hash    TEXT UNIQUE NOT NULL,
  device_name   TEXT,
  device_id     TEXT,
  ip_address    INET,
  expires_at    TIMESTAMPTZ NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE oauth_connections (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  provider      TEXT NOT NULL,  -- 'google','github','microsoft','jira','asana', etc.
  provider_uid  TEXT NOT NULL,
  access_token  BYTEA,          -- AES-encrypted
  refresh_token BYTEA,
  token_expiry  TIMESTAMPTZ,
  scopes        TEXT[],
  metadata      JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, provider)
);

CREATE TABLE devices (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  type          TEXT CHECK (type IN ('desktop','laptop','mobile','server','gateway')),
  os            TEXT,
  last_seen     TIMESTAMPTZ,
  is_gateway    BOOLEAN DEFAULT false,
  public_key    TEXT,           -- WireGuard public key
  ip_address    INET,
  capabilities  JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- WORKSPACE & PROJECTS
-- ============================================================

CREATE TABLE workspaces (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  slug          TEXT UNIQUE NOT NULL,
  owner_id      UUID REFERENCES users(id),
  plan          TEXT DEFAULT 'free' CHECK (plan IN ('free','pro','team','enterprise')),
  settings      JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE workspace_members (
  workspace_id  UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  role          TEXT DEFAULT 'member' CHECK (role IN ('owner','admin','member','guest','viewer')),
  joined_at     TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (workspace_id, user_id)
);

CREATE TABLE projects (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workspace_id  UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  description   TEXT,
  color         TEXT DEFAULT '#1B6EF3',
  icon          TEXT,
  status        TEXT DEFAULT 'active' CHECK (status IN ('active','archived','completed','paused')),
  priority      TEXT DEFAULT 'medium' CHECK (priority IN ('critical','high','medium','low')),
  storage_mode  TEXT DEFAULT 'cloud' CHECK (storage_mode IN ('cloud','local','hybrid')),
  start_date    DATE,
  due_date      DATE,
  metadata      JSONB DEFAULT '{}',
  created_by    UUID REFERENCES users(id),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE project_members (
  project_id    UUID REFERENCES projects(id) ON DELETE CASCADE,
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  role          TEXT DEFAULT 'member',
  joined_at     TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (project_id, user_id)
);

-- ============================================================
-- TASKS (Epic → Story → Task → Subtask)
-- ============================================================

CREATE TABLE tasks (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id     UUID REFERENCES projects(id) ON DELETE CASCADE,
  parent_id      UUID REFERENCES tasks(id),         -- subtask hierarchy
  type           TEXT DEFAULT 'task' CHECK (type IN ('epic','story','task','subtask','bug')),
  title          TEXT NOT NULL,
  description    TEXT,
  status         TEXT DEFAULT 'backlog' CHECK (status IN ('backlog','in_progress','in_review','blocked','done','archived')),
  priority       TEXT DEFAULT 'medium' CHECK (priority IN ('critical','high','medium','low','backlog')),
  assignee_id    UUID REFERENCES users(id),
  reporter_id    UUID REFERENCES users(id),
  due_date       TIMESTAMPTZ,
  start_date     TIMESTAMPTZ,
  estimate_hours NUMERIC(6,2),
  tracked_hours  NUMERIC(6,2) DEFAULT 0,
  position       INTEGER DEFAULT 0,               -- kanban ordering
  tags           TEXT[] DEFAULT '{}',
  custom_fields  JSONB DEFAULT '{}',
  external_refs  JSONB DEFAULT '{}',              -- {jira: "PROJ-123", asana: "...", trello: "..."}
  created_by     UUID REFERENCES users(id),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE task_dependencies (
  task_id        UUID REFERENCES tasks(id) ON DELETE CASCADE,
  depends_on_id  UUID REFERENCES tasks(id) ON DELETE CASCADE,
  type           TEXT DEFAULT 'blocks' CHECK (type IN ('blocks','relates_to','duplicates')),
  PRIMARY KEY (task_id, depends_on_id)
);

CREATE TABLE task_time_entries (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  task_id        UUID REFERENCES tasks(id) ON DELETE CASCADE,
  user_id        UUID REFERENCES users(id),
  started_at     TIMESTAMPTZ NOT NULL,
  ended_at       TIMESTAMPTZ,
  duration_secs  INTEGER,
  note           TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE task_comments (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  task_id        UUID REFERENCES tasks(id) ON DELETE CASCADE,
  author_id      UUID REFERENCES users(id),
  body           TEXT NOT NULL,
  reactions      JSONB DEFAULT '{}',
  edited_at      TIMESTAMPTZ,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE sprints (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id     UUID REFERENCES projects(id) ON DELETE CASCADE,
  name           TEXT NOT NULL,
  goal           TEXT,
  status         TEXT DEFAULT 'planned' CHECK (status IN ('planned','active','completed')),
  start_date     DATE,
  end_date       DATE,
  velocity       NUMERIC(6,2),
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE sprint_tasks (
  sprint_id      UUID REFERENCES sprints(id) ON DELETE CASCADE,
  task_id        UUID REFERENCES tasks(id) ON DELETE CASCADE,
  added_at       TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (sprint_id, task_id)
);

-- ============================================================
-- DOCUMENTS & FILES
-- ============================================================

CREATE TABLE documents (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id     UUID REFERENCES projects(id),
  workspace_id   UUID REFERENCES workspaces(id),
  title          TEXT NOT NULL,
  type           TEXT DEFAULT 'doc' CHECK (type IN ('doc','wiki','template','config','note')),
  content        JSONB,                           -- block-based content (Prosemirror/Lexical format)
  content_plain  TEXT,                            -- full-text search
  version        INTEGER DEFAULT 1,
  storage_path   TEXT,
  storage_provider TEXT,
  is_encrypted   BOOLEAN DEFAULT false,
  tags           TEXT[] DEFAULT '{}',
  linked_tasks   UUID[] DEFAULT '{}',
  shared_with    JSONB DEFAULT '[]',              -- [{user_id, permission}]
  created_by     UUID REFERENCES users(id),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE document_versions (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id    UUID REFERENCES documents(id) ON DELETE CASCADE,
  version        INTEGER NOT NULL,
  content        JSONB,
  diff           JSONB,
  saved_by       UUID REFERENCES users(id),
  saved_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_documents_fts ON documents USING gin(to_tsvector('english', coalesce(title,'') || ' ' || coalesce(content_plain,'')));
CREATE INDEX idx_tasks_fts     ON tasks     USING gin(to_tsvector('english', coalesce(title,'') || ' ' || coalesce(description,'')));

-- ============================================================
-- STORAGE NODES
-- ============================================================

CREATE TABLE storage_nodes (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workspace_id   UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  name           TEXT NOT NULL,
  type           TEXT CHECK (type IN ('cloud','local','gateway','s3','gdrive','dropbox','onedrive','git')),
  provider       TEXT,
  credentials    BYTEA,                           -- AES-encrypted JSON
  config         JSONB DEFAULT '{}',
  status         TEXT DEFAULT 'healthy' CHECK (status IN ('healthy','degraded','offline','syncing')),
  used_bytes     BIGINT DEFAULT 0,
  total_bytes    BIGINT,
  last_ping      TIMESTAMPTZ,
  is_primary     BOOLEAN DEFAULT false,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CONFIGURATION VAULT
-- ============================================================

CREATE TABLE config_profiles (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID REFERENCES users(id) ON DELETE CASCADE,
  name           TEXT NOT NULL,
  app_name       TEXT NOT NULL,                   -- 'vscode','git','ssh','docker','zsh', etc.
  scope          TEXT DEFAULT 'personal' CHECK (scope IN ('personal','project','team')),
  content        BYTEA NOT NULL,                  -- AES-256-GCM encrypted config blob
  content_hash   TEXT,
  version        INTEGER DEFAULT 1,
  is_synced      BOOLEAN DEFAULT false,
  applied_at     TIMESTAMPTZ,
  metadata       JSONB DEFAULT '{}',
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE config_applications (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  config_id      UUID REFERENCES config_profiles(id) ON DELETE CASCADE,
  device_id      UUID REFERENCES devices(id),
  applied_at     TIMESTAMPTZ DEFAULT NOW(),
  status         TEXT CHECK (status IN ('success','failed','pending')),
  error          TEXT
);

-- ============================================================
-- CALENDAR & MEETINGS
-- ============================================================

CREATE TABLE calendar_events (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workspace_id   UUID REFERENCES workspaces(id),
  project_id     UUID REFERENCES projects(id),
  title          TEXT NOT NULL,
  description    TEXT,
  start_time     TIMESTAMPTZ NOT NULL,
  end_time       TIMESTAMPTZ NOT NULL,
  is_recurring   BOOLEAN DEFAULT false,
  recurrence     JSONB,
  attendees      JSONB DEFAULT '[]',              -- [{user_id, email, rsvp}]
  meeting_url    TEXT,
  meeting_provider TEXT,                          -- 'google_meet','zoom','teams'
  linked_tasks   UUID[] DEFAULT '{}',
  external_id    TEXT,                            -- provider's event ID
  provider       TEXT,
  transcript_url TEXT,
  action_items   JSONB DEFAULT '[]',
  created_by     UUID REFERENCES users(id),
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- AI CONVERSATIONS
-- ============================================================

CREATE TABLE ai_conversations (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID REFERENCES users(id) ON DELETE CASCADE,
  project_id     UUID REFERENCES projects(id),
  title          TEXT,
  mode           TEXT DEFAULT 'text' CHECK (mode IN ('text','voice','ambient')),
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  updated_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ai_messages (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES ai_conversations(id) ON DELETE CASCADE,
  role           TEXT CHECK (role IN ('user','assistant','system')),
  content        TEXT NOT NULL,
  audio_url      TEXT,
  actions_taken  JSONB DEFAULT '[]',              -- [{type, entity_id, description}]
  tokens_used    INTEGER,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================

CREATE TABLE notifications (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID REFERENCES users(id) ON DELETE CASCADE,
  type           TEXT NOT NULL,
  title          TEXT NOT NULL,
  body           TEXT,
  entity_type    TEXT,
  entity_id      UUID,
  is_read        BOOLEAN DEFAULT false,
  channels       TEXT[] DEFAULT '{in_app}',
  delivered_via  TEXT[] DEFAULT '{}',
  metadata       JSONB DEFAULT '{}',
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SYNC LOG & AUDIT
-- ============================================================

CREATE TABLE sync_log (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID REFERENCES users(id),
  device_id      UUID REFERENCES devices(id),
  entity_type    TEXT NOT NULL,
  entity_id      UUID NOT NULL,
  operation      TEXT CHECK (operation IN ('create','update','delete','conflict')),
  delta          JSONB,
  vector_clock   JSONB,
  resolved_at    TIMESTAMPTZ,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE audit_log (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workspace_id   UUID REFERENCES workspaces(id),
  actor_id       UUID REFERENCES users(id),
  action         TEXT NOT NULL,
  entity_type    TEXT,
  entity_id      UUID,
  changes        JSONB,
  ip_address     INET,
  user_agent     TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX idx_tasks_project    ON tasks(project_id);
CREATE INDEX idx_tasks_assignee   ON tasks(assignee_id);
CREATE INDEX idx_tasks_status     ON tasks(status);
CREATE INDEX idx_tasks_due        ON tasks(due_date);
CREATE INDEX idx_documents_proj   ON documents(project_id);
CREATE INDEX idx_notifications_u  ON notifications(user_id, is_read);
CREATE INDEX idx_sync_log_entity  ON sync_log(entity_type, entity_id);
CREATE INDEX idx_audit_workspace  ON audit_log(workspace_id, created_at DESC);
CREATE INDEX idx_sessions_token   ON sessions(token_hash);
CREATE INDEX idx_calendar_time    ON calendar_events(start_time, end_time);
