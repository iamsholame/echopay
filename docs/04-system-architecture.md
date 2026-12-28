# 04 · System design and architecture

## Architecture decision record
ADR-01: Next.js App Router + TypeScript + React, single repository, Node.js 24+ (AWS guide prerequisite), npm lockfile. Use semantic UI and lightweight CSS/Tailwind only if helpful. Choose versions from supported releases and pin; do not invent latest versions. Modular monolith, no Kubernetes, separate mobile app or microservices. Server route handlers enforce policies and integrate adapters. Amplify Gen 3 frontend and managed backend (PostgreSQL 17, Auth, generated Data API); use its official skill. No mixing Gen 2 setup commands with Gen 3. Verify SDK API shape, authenticated access and atomic PostgreSQL RPC support in spike before coding features.

```mermaid
flowchart TD
  C[Accessible customer web] --> API[Next.js server routes on Amplify]
  A[Scoped agent web] --> API
  V[Voice simulator] --> API
  API --> AUTH[Managed Auth / demo session]
  API --> E[Transaction domain service]
  E --> DB[Amplify Postgres / atomic RPC]
  E --> P[Sandbox payment adapter]
  E --> N[Notification outbox]
  N --> T[Simulator or allowlisted telephony test]
  DB --> R[Receipt and audit read model]
```

**Trust boundaries.** Browser, agent and telephony callbacks are untrusted. Domain validation and role checks run server-side. RLS and grants deny direct mutation of money, roles, approvals and audit rows. Use server-only privileged identity only when required; never ship credentials or service tokens. If RPC is unavailable through the documented Data API, implement atomic transaction in a supported server PostgreSQL connection or a tightly scoped Lambda plus appropriate permissions; do not split ledger writes into client requests. Gate deployment on proving this path. [S3–S5]

## Modules and boundaries
| Module | Responsibility |
|---|---|
| Identity | Isolated synthetic session, role binding, expiry, consent/preferences; optional managed auth for private developer tests. |
| Intent | Canonical customer amount/fee/agent/recipient, quote generation and immutable version. |
| Authorization | Review, exact digest, fresh session proof, single-use approval, expiry/revocation. |
| Ledger | Double-entry simulated postings, balance validation, reconciliation. |
| Cash workflow | Reference lookup scoped to assigned agent, matching, handover reporting and disputes. |
| Voice | Channel interface, session state, prompt catalogue, keypad simulator, optional test provider. |
| Notification | Outbox events, bounded retry, delivery state separate from financial state. |
| Audit | Append-only business event history, redacted operational logs, evidence read model. |

**Domain adapters:** PaymentProvider.quote/resolveRecipient/execute/status; CommunicationProvider.notify/startSession/parseEvent; AuthPolicy.verifyReview; CurrencyConfig.format/parse; PromptCatalog.render. Implement sandbox only by default. Real providers need independently approved credentials, signed webhooks, reconciliation and legal review. Avoid implying generic Paystack transfer API can debit arbitrary customer accounts. Keep provider network actions outside database locks; sandbox posts atomically inside DB.

## Data model and isolation
Use UUIDs and timestamps (UTC), BIGINT minor units (NGN 100 kobo = 1 naira), ISO currency, integer arithmetic; serialize money to decimal strings at JSON boundaries. No floating-point currency. Session and role scope every entity. All balances derive from ledger or transactionally updated cache reconciled to it. Add foreign keys, unique constraints, CHECKs and indexes (session_id, status, created_at). Never expose bank account details because all records are fictional.

| Table | Key fields / invariants |
|---|---|
| demo_sessions | id, hashed_token, expires_at, created_at; isolated per browser scenario; expiration and quotas. |
| actors | id, session_id, role customer/agent/system, locale, alias; roles immutable through client. |
| accounts | id, session_id, owner_id, currency, kind, balance_minor; nonnegative for customer; system account may be negative. |
| recipients | id, session_id, alias, account_id; seeded and scoped. |
| intents | id, session_id, customer_id, type, recipient_id/agent_id, amount_minor, fee_minor, currency, quote_version, quote_digest, status, expires_at, version. |
| agent_requests | id, intent_id, agent_id, amount_minor, fee_minor, currency, submitted_at, mismatch_reason; immutable submission. |
| approvals | id, intent_id, quote_version, digest, actor_id, channel, authenticated_at, expires_at, consumed_at; unique per intent/version. |
| ledger_transactions | id, intent_id unique, execution_key unique, committed_at, currency. |
| ledger_entries | id, ledger_tx_id, account_id, signed_minor, currency; balanced sum per transaction, same currency enforced in posting function. |
| cash_handover | intent_id, agent_reported_at, customer_confirmation, issue_code; no ledger rewrite. |
| idempotency | session_id, actor_id, operation, key, request_hash, result_ref, expiry; unique scope. |
| call_sessions / outbox | session_id, intent_id, channel, state, event_id unique, retry_count, expires_at; no real numbers by default. |
| audit_events / disputes | id, session_id, actor_id, intent_id, action, reason_code, timestamp; no secrets, append-only grants. |

Use composite foreign keys (session_id, id) where appropriate, explicit row ownership checks in RPC, service-only ledger mutation, RLS deny by default and tests for anonymous/authenticated roles. If implementing signed digest, hash canonical versioned JSON with stable ordering and explicit type; store server-generated digest and validate on every approval/execute. Hash alone does not authenticate users.
