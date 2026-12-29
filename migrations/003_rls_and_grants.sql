-- RLS and privilege grants.
-- The application role (hearmypay_app) has restricted access.
-- Service/migration role retains full access.

BEGIN;

-- Create app role if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'hearmypay_app') THEN
    CREATE ROLE hearmypay_app NOLOGIN;
  END IF;
END;
$$;

-- Revoke all public defaults
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM PUBLIC;

-- Grant connect, usage
GRANT CONNECT ON DATABASE hearmypay_dev TO hearmypay_app;
GRANT USAGE ON SCHEMA public TO hearmypay_app;

-- Grant table-level access (no direct money or approval mutation)
GRANT SELECT ON demo_sessions, actors, accounts, recipients, intents,
                agent_requests, approvals, ledger_transactions, ledger_entries,
                cash_handover, idempotency, audit_events, outbox
  TO hearmypay_app;

GRANT INSERT ON demo_sessions, actors, accounts, recipients, intents,
               agent_requests, approvals, cash_handover,
               idempotency, audit_events, outbox
  TO hearmypay_app;

-- NO direct UPDATE/DELETE on ledger_transactions, ledger_entries, audit_events
-- Ledger writes happen only through the post_sandbox_transaction() function
GRANT UPDATE ON demo_sessions, actors, intents, cash_handover, idempotency, outbox
  TO hearmypay_app;

-- Allow calling the atomic posting function
GRANT EXECUTE ON FUNCTION post_sandbox_transaction(UUID, UUID, UUID, INTEGER, TEXT, TEXT)
  TO hearmypay_app;

-- Enable RLS on all sensitive tables
ALTER TABLE demo_sessions    ENABLE ROW LEVEL SECURITY;
ALTER TABLE actors           ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts         ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipients       ENABLE ROW LEVEL SECURITY;
ALTER TABLE intents          ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_requests   ENABLE ROW LEVEL SECURITY;
ALTER TABLE approvals        ENABLE ROW LEVEL SECURITY;
ALTER TABLE ledger_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ledger_entries   ENABLE ROW LEVEL SECURITY;
ALTER TABLE cash_handover    ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events     ENABLE ROW LEVEL SECURITY;
ALTER TABLE outbox           ENABLE ROW LEVEL SECURITY;

-- Deny all by default for app role (explicit policies required)
-- The application enforces session scope in SQL WHERE clauses in addition to RLS

COMMIT;
