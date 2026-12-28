# 07 · Quality assurance and release specification

## Test strategy
Unit: pure parsing, money, quote hash, state transitions, error mapping and prompt selection. Integration: actual PostgreSQL constraints, scoped access, concurrent transactions, replay and rollback. E2E: browser customer and agent sessions, phone simulator, failure recovery and accessible receipts. Manual: TalkBack, keyboard, audio comprehension, native-language review, slow connection, real participant evaluation. Security: threat-model driven negative cases and dependency review. Record environment, commit, date, command, expected, observed and status; do not report tests as passed unless executed.

| Test | Expected result |
|---|---|
| T01 transfer 3,000 + 10 fee | Exactly 3,010 demo debit; recipient 3,000; fee account 10; balanced journal. |
| T02 cash 5,000 + 100 fee | Correct quote and debit 5,100; cash handover not yet confirmed. |
| T03 agent asks 10,000 instead of 5,000 | Reject mismatch; no postings; accessible explanation. |
| T04 fee 100 changed to 200 | Reject or fresh explicit intent; no old approval. |
| T05 wrong currency/agent/recipient | Deny; no execution; log reason. |
| T06 quote expiry / stale version | Reject; offer restart; no mutation of terminal intent. |
| T07 duplicate click / parallel approvals | Exactly one ledger transaction; consistent idempotent reply. |
| T08 key reused with different payload | 409 conflict; no additional debit. |
| T09 insufficient balance / negative amount / overflow | Reject; no negative customer balance or invalid arithmetic. |
| T10 failure midway posting | All writes rolled back; no receipt or partial debit. |
| T11 cross-session read/write / agent approval | Deny; no sensitive fields in response. |
| T12 anonymous ledger mutation | Deny through Data API and API routes. |
| T13 voice duplicate event / invalid menu / timeout | No extra approval; repeat or cancel safely. |
| T14 dropped network after submit | Reload authoritative state; never automatically repeat a debit. |
| T15 receipt on rejected/pending intent | No success receipt; clear state and reference. |
| T16 agent reports cash but user disputes | Separate dispute record; no claim of cash verification or automatic refund. |
| T17 keyboard and TalkBack journey | All supported tasks independently navigable; announcements and focus correct. |
| T18 320px / 200% / reduced motion | No critical content clipping or inaccessible controls. |
| T19 malicious input / CSRF / forged callback | Rejected or safely rendered; no unauthorized state change. |
| T20 public demo reset and quotas | New isolated session, old session unavailable, no real call or funds. |

## Performance and operational targets
Target p95 server response under 2 seconds after warm start for core sandbox operations; report cold starts separately. Target initial compressed transfer below 500 KB excluding optional audio (measure; not a claim). Test slow mobile network, retry states and no-data warning. Voice prompts can be cached if non-sensitive; never cache transactions. Limit public sandbox session life to 24 hours and per-session operations (proposed 50); choose enforceable global quotas. Use short-lived review/reference (five minutes) with accessible restart. Keep logs minimal and expire demo data with reviewed cleanup; no unapproved scheduler costs.

## Release gates
P0 complete; no unresolved critical/high security defects; no known blocking accessibility defects in tested core journeys; integration ledger checks pass; dependency and secret scan reviewed; all test results recorded; README clean install verified; public app reachable incognito without real account; cost/quotas reviewed; every simulation explicitly labeled; private research material excluded. If any condition fails, fix or remove feature; never claim production security. Maintain rollback to last known good frontend and compatible schema; migrations forward-compatible and backed up. Stop demo on any leakage or unexpected charges and revoke affected credentials.
