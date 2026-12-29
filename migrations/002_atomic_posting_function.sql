-- Atomic posting function for sandbox ledger.
-- Called server-side only via privileged connection.
-- Guards: session scope, role, version/digest, status eligibility,
--         balance, currency, idempotency, single-use approval.

BEGIN;

CREATE OR REPLACE FUNCTION post_sandbox_transaction(
  p_intent_id      UUID,
  p_session_id     UUID,
  p_customer_id    UUID,
  p_quote_version  INTEGER,
  p_quote_digest   TEXT,
  p_execution_key  TEXT
)
RETURNS TABLE (
  ledger_tx_id  UUID,
  committed_at  TIMESTAMPTZ
)
LANGUAGE plpgsql
AS $$
DECLARE
  v_intent          intents%ROWTYPE;
  v_customer_acct   accounts%ROWTYPE;
  v_recipient_acct  accounts%ROWTYPE;
  v_fee_acct        accounts%ROWTYPE;
  v_approval        approvals%ROWTYPE;
  v_tx_id           UUID;
  v_now             TIMESTAMPTZ := now();
  v_total_minor     BIGINT;
BEGIN
  -- Lock intent in stable order to prevent deadlocks
  SELECT * INTO v_intent
    FROM intents
   WHERE id = p_intent_id
     AND session_id = p_session_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'NOT_FOUND: intent not found or cross-session access denied';
  END IF;

  -- Status must be REVIEW_READY
  IF v_intent.status != 'REVIEW_READY' THEN
    RAISE EXCEPTION 'STALE_INTENT: intent status is % not REVIEW_READY', v_intent.status;
  END IF;

  -- Customer must match
  IF v_intent.customer_id != p_customer_id THEN
    RAISE EXCEPTION 'ROLE_VIOLATION: actor is not the intent owner';
  END IF;

  -- Version and digest must match exactly
  IF v_intent.quote_version != p_quote_version THEN
    RAISE EXCEPTION 'STALE_INTENT: quote version mismatch';
  END IF;
  IF v_intent.quote_digest IS DISTINCT FROM p_quote_digest THEN
    RAISE EXCEPTION 'STALE_INTENT: quote digest mismatch';
  END IF;

  -- Intent must not be expired
  IF v_intent.expires_at <= v_now THEN
    UPDATE intents SET status = 'EXPIRED', updated_at = v_now WHERE id = p_intent_id;
    RAISE EXCEPTION 'INTENT_EXPIRED: intent has expired';
  END IF;

  -- Idempotency: same execution key must not exist
  IF EXISTS (SELECT 1 FROM ledger_transactions WHERE execution_key = p_execution_key) THEN
    RAISE EXCEPTION 'ALREADY_COMMITTED: duplicate execution key';
  END IF;

  -- Consume approval (single-use)
  SELECT * INTO v_approval
    FROM approvals
   WHERE intent_id = p_intent_id
     AND quote_version = p_quote_version
     AND consumed_at IS NULL
     AND expires_at > v_now
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'ROLE_VIOLATION: no valid unexpired approval found';
  END IF;

  UPDATE approvals SET consumed_at = v_now WHERE id = v_approval.id;

  -- Lock customer account
  SELECT * INTO v_customer_acct
    FROM accounts
   WHERE owner_id = p_customer_id
     AND session_id = p_session_id
     AND currency = v_intent.currency
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'NOT_FOUND: customer account not found';
  END IF;

  v_total_minor := v_intent.amount_minor + v_intent.fee_minor;

  -- Balance check
  IF v_customer_acct.balance_minor < v_total_minor THEN
    UPDATE intents SET status = 'FAILED', updated_at = v_now WHERE id = p_intent_id;
    RAISE EXCEPTION 'INSUFFICIENT_BALANCE: not enough funds';
  END IF;

  -- Insert ledger transaction
  INSERT INTO ledger_transactions (intent_id, execution_key, currency, committed_at)
  VALUES (p_intent_id, p_execution_key, v_intent.currency, v_now)
  RETURNING id INTO v_tx_id;

  -- Debit customer
  INSERT INTO ledger_entries (ledger_tx_id, account_id, signed_minor, currency)
  VALUES (v_tx_id, v_customer_acct.id, -v_total_minor, v_intent.currency);

  UPDATE accounts
     SET balance_minor = balance_minor - v_total_minor
   WHERE id = v_customer_acct.id;

  -- Determine credit targets
  IF v_intent.type = 'transfer' AND v_intent.recipient_id IS NOT NULL THEN
    SELECT a.* INTO v_recipient_acct
      FROM accounts a
      JOIN recipients r ON r.account_id = a.id
     WHERE r.id = v_intent.recipient_id
       AND a.session_id = p_session_id
    FOR UPDATE;

    INSERT INTO ledger_entries (ledger_tx_id, account_id, signed_minor, currency)
    VALUES (v_tx_id, v_recipient_acct.id, v_intent.amount_minor, v_intent.currency);

    UPDATE accounts
       SET balance_minor = balance_minor + v_intent.amount_minor
     WHERE id = v_recipient_acct.id;
  ELSIF v_intent.type = 'cashout' AND v_intent.agent_id IS NOT NULL THEN
    SELECT a.* INTO v_recipient_acct
      FROM accounts a
     WHERE a.owner_id = v_intent.agent_id
       AND a.session_id = p_session_id
    FOR UPDATE;

    INSERT INTO ledger_entries (ledger_tx_id, account_id, signed_minor, currency)
    VALUES (v_tx_id, v_recipient_acct.id, v_intent.amount_minor, v_intent.currency);

    UPDATE accounts
       SET balance_minor = balance_minor + v_intent.amount_minor
     WHERE id = v_recipient_acct.id;
  END IF;

  -- Commit intent status
  UPDATE intents
     SET status = 'COMMITTED', updated_at = v_now
   WHERE id = p_intent_id;

  -- Audit
  INSERT INTO audit_events (session_id, actor_id, intent_id, action)
  VALUES (p_session_id, p_customer_id, p_intent_id, 'TRANSACTION_COMMITTED');

  RETURN QUERY SELECT v_tx_id, v_now;
END;
$$;

COMMIT;
