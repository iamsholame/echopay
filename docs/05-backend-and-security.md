# 05 · Backend, transaction protocol and security

## API contracts (proposed)
All routes under `/api/v1`. HTTPS JSON, strict runtime schema, server-side role checks and session-scoped queries. Mutations require CSRF protection for cookie sessions, same-origin checks, rate limits, request ID and idempotency key where appropriate. Return `{data, requestId}` or `{error:{code,message,retryable},requestId}`; no stack traces. Use 400 validation, 401 session expired, 403 role violation, 404 scoped not found, 409 stale/conflict, 429 quota, 503 temporary unavailability. Money values are integer minor-unit strings; return localized display separately. API examples are contracts, not implemented code.

| Method / path | Actor | Contract |
|---|---|---|
| POST /demo/sessions | Public | Creates isolated seeded scenario; sets secure httpOnly cookie; rate limited. |
| GET /customer/accounts | Customer | Returns only scoped synthetic balances. |
| GET /recipients | Customer | Returns seeded recipient aliases and verified demo identity. |
| POST /intents | Customer | type, recipientId or agentId, amountMinor, expectedFeeMinor, currency; server validates and produces immutable intent/reference. |
| POST /agent/requests | Assigned agent | reference, amountMinor, feeMinor, currency; compare intent, return mismatch or review-ready. |
| GET /intents/:id | Scoped actor | Authorized quote, expiry, current version and status; agent gets only necessary fields. |
| POST /intents/:id/approve | Customer | quoteVersion, quoteDigest, reviewChallenge; verify session and consume single-use review; atomically post sandbox ledger. |
| POST /intents/:id/reject | Customer | Reject eligible pending intent; never reverse committed debit. |
| POST /voice/sessions | Scoped actor | Creates simulated inbound/outbound call; never accepts arbitrary destination. |
| POST /voice/sessions/:id/events | Scoped actor | eventId and keypad/menu action; validate state and demo role; duplicate safe. |
| GET /receipts/:id | Customer | Authoritative committed ledger receipt. |
| POST /cash/:id/handover | Assigned agent/customer | Report agent delivery or customer received/discrepancy; separate from ledger. |
| GET /history / GET /audit | Scoped actor | Paginated own transactions and sanitized timeline. |
| POST /demo/reset | Session owner | Close old session, create fresh isolated scenario; no shared-data deletion. |

## State machine
Transfer: CREATED → REVIEW_READY → APPROVED → COMMITTED. Cash-out: CREATED → AWAITING_AGENT → REVIEW_READY → APPROVED → COMMITTED. Mismatch → REJECTED_MISMATCH; expired → EXPIRED; explicit user cancel → CANCELLED. APPROVED and COMMITTED are in one atomic sandbox operation; do not expose intermediate approval if transaction rolls back. Insufficient balance → FAILED with no ledger entry (or deterministic rejection). Terminal states cannot be reactivated. Handover status is separate: NOT_REPORTED → AGENT_REPORTED → CUSTOMER_CONFIRMED or DISPUTED. In future external rails use EXECUTING/PENDING_RECONCILIATION, query authoritative provider, never blindly retry a possibly settled debit.

**Posting algorithm:** begin transaction, lock intent and relevant accounts in stable order; ensure caller is scoped customer, version/digest matches, status eligible, review proof unexpired, expected agent/fee/amount exact, enough balance and currency consistent. Resolve idempotency key; same key/different payload returns conflict. Insert unique ledger transaction, insert debit and credit entries (customer -(cash+fee), agent/recipient +cash, fee account +fee; zero fee entry optional), verify balanced sum; update cached balances and consumed approval, write audit/outbox, commit. Return receipt from committed record. If any step fails, rollback all. Two requests cannot both commit. Database constraints and transaction tests are release gates. No floating-point amounts.

## Demo identity and authorization
Use signed-in managed auth or server-issued opaque high-entropy session token (hash at rest; secure HttpOnly SameSite cookie); public demo role separation is synthetic and disclosed. A customer session and paired agent session are distinct role-bound tokens; issue agent pairing only via deliberate demo scenario control and scope to one session/assigned agent. Never trust a role toggle or client header to authorize mutation. Review challenge generated server-side for exact quote, expires (proposed five minutes), single use. This demonstrates protocol correctness, not real-world identity assurance. Browser voice simulator may approve as enrolled synthetic identity through same server path; an actual inbound/outbound phone number is not trusted identity. Live call notification only by default, no payment approval from caller ID or DTMF alone. Real phone approval requires financial partner-approved authentication, SIM-swap controls, anti-replay, recovery, accessible alternatives and risk review. [S7–S9]

## Threat model and controls
| Threat | Control / test |
|---|---|
| Agent modifies cash or fee | Compare exact server-held intent; require fresh intent on change; test both. |
| Replay / concurrent approval | Unique execution key, row locks, atomic consume; run parallel requests and reconcile. |
| Recipient substitution | Resolve seeded recipient server-side; bind identity and amount; no ambiguous AI execution. |
| Cross-user IDOR | Session-scoped query, RLS, composite keys; attempt another session's IDs. |
| Role escalation | Immutable server-side role; deny direct mutation; test agent approval and anonymous ledger writes. |
| Phone spoofing / SIM swap | No real caller-ID approval; generic notification and trusted callback; future partner controls. |
| Webhook spoof / duplicate | Provider-documented validation or authenticated gateway; if unavailable keep simulator only; replay dedup. |
| XSS, CSRF, SQL injection | Escape output, CSP, same-origin/CSRF, parameterized SQL, strict schemas; security tests. |
| Public abuse / spending | Rate limits, session quotas, small max amounts, no arbitrary phone input, no live funds, no public paid APIs. |
| Sensitive logging | No credentials, call recordings, real identifiers, secret-bearing URLs or full financial payloads; redact and restrict logs. |

Production boundary: privacy impact assessment, local counsel, data minimization, provider agreements, encryption, independent security testing, fraud monitoring, accessible recovery and dispute handling, licensing and local regulatory approvals. No public claim of compliance. Treat real bank PIN/OTP as never collected by HearMyPay. No biometric or voiceprint in MVP.

## Reference scenario and concrete API examples
Seed a customer with 4,550,000 kobo (₦45,500), two fictional recipients and one agent. A system funding account balances initial postings; seed only once per session. The test fee schedule is a fixed, labeled sandbox fixture: 1,000 kobo transfer fee and 10,000 kobo cash-out fee. All money examples are illustrative. Restrict demo transactions to NGN initially; a second currency may be a configurable fixture, never an FX transfer.

```json
POST /api/v1/intents
{
  "type": "cashout", "agentId": "<seeded-agent-id>",
  "amountMinor": "500000", "expectedFeeMinor": "10000",
  "currency": "NGN"
}
```

Server returns an opaque intent ID, reference, quote version, expiry and AWAITING_AGENT state. A mismatching agent request of `1000000` minor units transitions the intent to REJECTED_MISMATCH. Starting again creates a new intent; the previous one remains terminal. A matching request becomes REVIEW_READY, and a server-created challenge permits an authenticated synthetic customer review. Only the exact canonical fields may execute. Receipt contains intent reference, ledger reference, amountMinor, feeMinor, totalMinor, currency, provider status `SIMULATED_COMMITTED`, timestamp and separate cash handover status. No receipt is derived from an agent's input alone.

Agent pairing: generate a one-time short-lived pairing token from the customer demo session, redeem in a separate browser profile/window via a POST (not a secret in a URL). The server creates a new scoped agent token; customer token remains separate. Use independent cookie names or separate profiles; never let an agent token switch itself into customer role. Public demo is explicitly a role-play sandbox; no claim that it verifies real identity. For voice simulator, use the enrolled synthetic customer session and review challenge. Do not implement a bypass flag for approval, even in demo; tests may use dedicated fixtures behind local-only helpers.
