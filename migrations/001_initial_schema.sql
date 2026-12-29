-- HearMyPay initial schema
-- All amounts in integer minor units (kobo for NGN). No floating-point money.
-- UUID primary keys, UTC timestamps, session-scoped rows.
-- Run with a privileged connection; application role uses restricted grants below.

BEGIN;

-- ── Sessions ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS demo_sessions (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  hashed_token  TEXT        NOT NULL UNIQUE,
  expires_at    TIMESTAMPTZ NOT NULL,
  op_count      INTEGER     NOT NULL DEFAULT 0,
  max_ops       INTEGER     NOT NULL DEFAULT 50,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Actors ────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS actors (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  UUID        NOT NULL REFERENCES demo_sessions(id),
  role        TEXT        NOT NULL CHECK (role IN ('customer','agent','system')),
  locale      TEXT        NOT NULL DEFAULT 'en',
  alias       TEXT        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS actors_session_idx ON actors(session_id);

-- ── Accounts ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS accounts (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id     UUID        NOT NULL REFERENCES demo_sessions(id),
  owner_id       UUID        NOT NULL REFERENCES actors(id),
  currency       TEXT        NOT NULL DEFAULT 'NGN',
  kind           TEXT        NOT NULL DEFAULT 'current',
  balance_minor  BIGINT      NOT NULL DEFAULT 0 CHECK (balance_minor >= 0),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS accounts_session_idx ON accounts(session_id);

-- ── Recipients ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS recipients (
  id          UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  UUID    NOT NULL REFERENCES demo_sessions(id),
  alias       TEXT    NOT NULL,
  account_id  UUID    NOT NULL REFERENCES accounts(id),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Intents ───────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS intents (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id       UUID        NOT NULL REFERENCES demo_sessions(id),
  customer_id      UUID        NOT NULL REFERENCES actors(id),
  type             TEXT        NOT NULL CHECK (type IN ('transfer','cashout')),
  recipient_id     UUID        REFERENCES recipients(id),
  agent_id         UUID        REFERENCES actors(id),
  amount_minor     BIGINT      NOT NULL CHECK (amount_minor > 0),
  fee_minor        BIGINT      NOT NULL CHECK (fee_minor >= 0),
  currency         TEXT        NOT NULL DEFAULT 'NGN',
  reference        TEXT        NOT NULL UNIQUE,
  quote_version    INTEGER     NOT NULL DEFAULT 1,
  quote_digest     TEXT,
  status           TEXT        NOT NULL DEFAULT 'CREATED',
  expires_at       TIMESTAMPTZ NOT NULL,
  version          INTEGER     NOT NULL DEFAULT 1,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT intents_status_check CHECK (
    status IN ('CREATED','AWAITING_AGENT','REVIEW_READY','APPROVED',
               'COMMITTED','REJECTED_MISMATCH','EXPIRED','CANCELLED','FAILED')
  )
);
CREATE INDEX IF NOT EXISTS intents_session_idx    ON intents(session_id);
CREATE INDEX IF NOT EXISTS intents_reference_idx  ON intents(reference);
CREATE INDEX IF NOT EXISTS intents_status_idx     ON intents(status);

-- ── Agent requests ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS agent_requests (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  intent_id       UUID        NOT NULL REFERENCES intents(id),
  agent_id        UUID        NOT NULL REFERENCES actors(id),
  amount_minor    BIGINT      NOT NULL CHECK (amount_minor > 0),
  fee_minor       BIGINT      NOT NULL CHECK (fee_minor >= 0),
  currency        TEXT        NOT NULL,
  mismatch_reason TEXT,
  submitted_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Approvals ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS approvals (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  intent_id        UUID        NOT NULL REFERENCES intents(id),
  quote_version    INTEGER     NOT NULL,
  digest           TEXT        NOT NULL,
  actor_id         UUID        NOT NULL REFERENCES actors(id),
  channel          TEXT        NOT NULL CHECK (channel IN ('web','voice')),
  authenticated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at       TIMESTAMPTZ NOT NULL,
  consumed_at      TIMESTAMPTZ,
  CONSTRAINT approvals_intent_version_uniq UNIQUE (intent_id, quote_version)
);

-- ── Ledger transactions ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ledger_transactions (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  intent_id      UUID        NOT NULL UNIQUE REFERENCES intents(id),
  execution_key  TEXT        NOT NULL UNIQUE,
  currency       TEXT        NOT NULL,
  committed_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Ledger entries ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ledger_entries (
  id             UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  ledger_tx_id   UUID    NOT NULL REFERENCES ledger_transactions(id),
  account_id     UUID    NOT NULL REFERENCES accounts(id),
  signed_minor   BIGINT  NOT NULL,
  currency       TEXT    NOT NULL
);
CREATE INDEX IF NOT EXISTS ledger_entries_tx_idx ON ledger_entries(ledger_tx_id);

-- ── Cash handover ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS cash_handover (
  intent_id              UUID PRIMARY KEY REFERENCES intents(id),
  agent_reported_at      TIMESTAMPTZ,
  customer_confirmation  TEXT CHECK (customer_confirmation IN ('CONFIRMED','DISPUTED')),
  issue_code             TEXT,
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Idempotency ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS idempotency (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id   UUID        NOT NULL REFERENCES demo_sessions(id),
  actor_id     UUID        NOT NULL REFERENCES actors(id),
  operation    TEXT        NOT NULL,
  key          TEXT        NOT NULL,
  request_hash TEXT        NOT NULL,
  result_ref   TEXT,
  expiry       TIMESTAMPTZ NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT idempotency_scope_uniq UNIQUE (session_id, actor_id, operation, key)
);

-- ── Audit events ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS audit_events (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  UUID        NOT NULL REFERENCES demo_sessions(id),
  actor_id    UUID        REFERENCES actors(id),
  intent_id   UUID        REFERENCES intents(id),
  action      TEXT        NOT NULL,
  reason_code TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS audit_events_session_idx ON audit_events(session_id);

-- ── Outbox ────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS outbox (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id   UUID        NOT NULL REFERENCES demo_sessions(id),
  intent_id    UUID        REFERENCES intents(id),
  channel      TEXT        NOT NULL CHECK (channel IN ('sms','voice','web')),
  event_id     TEXT        NOT NULL UNIQUE,
  state        TEXT        NOT NULL DEFAULT 'PENDING' CHECK (state IN ('PENDING','SENT','FAILED')),
  retry_count  INTEGER     NOT NULL DEFAULT 0,
  expires_at   TIMESTAMPTZ NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMIT;
