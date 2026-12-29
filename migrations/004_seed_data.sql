-- Seed data helper function.
-- Called per demo session to create a consistent sandbox scenario.
-- Uses synthetic data only. No real personal information.

BEGIN;

CREATE OR REPLACE FUNCTION seed_demo_session(p_session_id UUID)
RETURNS VOID
LANGUAGE plpgsql
AS $$
DECLARE
  v_customer_id  UUID;
  v_agent_id     UUID;
  v_sys_id       UUID;
  v_cust_acct    UUID;
  v_agent_acct   UUID;
  v_sys_acct     UUID;
  v_recip1_id    UUID;
  v_recip2_id    UUID;
  v_recip1_acct  UUID;
  v_recip2_acct  UUID;
BEGIN
  -- Customer actor
  INSERT INTO actors (session_id, role, locale, alias)
    VALUES (p_session_id, 'customer', 'en', 'Demo Customer')
    RETURNING id INTO v_customer_id;

  -- Agent actor
  INSERT INTO actors (session_id, role, locale, alias)
    VALUES (p_session_id, 'agent', 'en', 'Agent Musa')
    RETURNING id INTO v_agent_id;

  -- System actor (for funding the sandbox)
  INSERT INTO actors (session_id, role, locale, alias)
    VALUES (p_session_id, 'system', 'en', 'System')
    RETURNING id INTO v_sys_id;

  -- Customer account: seed ₦45,500 = 4,550,000 kobo
  INSERT INTO accounts (session_id, owner_id, currency, kind, balance_minor)
    VALUES (p_session_id, v_customer_id, 'NGN', 'current', 4550000)
    RETURNING id INTO v_cust_acct;

  -- Agent account: seed ₦0
  INSERT INTO accounts (session_id, owner_id, currency, kind, balance_minor)
    VALUES (p_session_id, v_agent_id, 'NGN', 'current', 0)
    RETURNING id INTO v_agent_acct;

  -- System account (may go negative — no check constraint)
  INSERT INTO accounts (session_id, owner_id, currency, kind, balance_minor)
    VALUES (p_session_id, v_sys_id, 'NGN', 'float', 0)
    RETURNING id INTO v_sys_acct;

  -- Recipient 1: Amina Yusuf
  INSERT INTO accounts (session_id, owner_id, currency, kind, balance_minor)
    VALUES (p_session_id, v_sys_id, 'NGN', 'current', 0)
    RETURNING id INTO v_recip1_acct;

  INSERT INTO recipients (session_id, alias, account_id)
    VALUES (p_session_id, 'Amina Yusuf', v_recip1_acct)
    RETURNING id INTO v_recip1_id;

  -- Recipient 2: Chukwudi Obi
  INSERT INTO accounts (session_id, owner_id, currency, kind, balance_minor)
    VALUES (p_session_id, v_sys_id, 'NGN', 'current', 0)
    RETURNING id INTO v_recip2_acct;

  INSERT INTO recipients (session_id, alias, account_id)
    VALUES (p_session_id, 'Chukwudi Obi', v_recip2_acct)
    RETURNING id INTO v_recip2_id;
END;
$$;

COMMIT;
