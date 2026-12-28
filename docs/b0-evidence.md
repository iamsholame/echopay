# EchoPay B0 evidence

Date: 27 December 2026
Repository commit at start: `8c33361b12a0f4a983507ca4382b0d888e7aaf43`

## Scope

B0 is limited to local toolchain verification and backend feasibility. No
customer, agent, transfer, cash-out, voice, or payment features have been
implemented.

## Verified

| Check | Result |
|---|---|
| Node.js | `v24.24.0` |
| npm | `11.21.3` |
| Next.js | `16.5.3` |
| AWS CLI | `2.44.8` |
| Amplify Gen 3 CLI | `aws amplifygen3` available |
| Amplify local stack | Gateway, PostgreSQL, auth, and Mailpit healthy |
| Amplify migration state | B0 migration applied with no drift or pending migrations |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run test:b0` | Passed against the Amplify-managed local PostgreSQL database |
| Product metadata | Uses EchoPay and no longer fetches Google Fonts |

## Implemented

- `amplify.jsonc` initializes EchoPay as a full-stack Amplify Gen 3 app.
- The B0 migration creates isolated sessions, role-bound actors, integer NGN
  accounts, intents, agent requests, approvals, double-entry ledger rows,
  idempotency records, and audit events.
- `commit_sandbox_intent` is a server-only security-definer function. It checks
  session and role, quote digest/version, approval freshness, exact cash-out
  agent request, account currency, balance, idempotency, and ledger balance
  before committing one atomic posting.
- RLS is enabled and public/client function execution is revoked. The app will
  call the posting function only from server-side code.
- Tests cover transfer, replay, changed-payload conflict, expiry rollback,
  cash-out amount mismatch, corrected cash-out, insufficient balance, and two
  concurrent approval requests. The concurrency test produced exactly one
  committed ledger transaction.

## Remaining environment items

- The Amplify Gen 3 JavaScript client and Next.js adapter packages were not
  downloaded because npm registry access remained unavailable. The local
  backend and SQL acceptance suite do not depend on those packages yet.
- The standard Next.js Turbopack production build remains blocked by this
  environment's worker-process/port restriction; this is separate from the
  migration and database tests.
- No cloud resources were created or deployed.

## Next B0 action

Install the Gen 3 client/Next.js adapter when npm access is available, then
wire the server-only database adapter without exposing direct ledger mutation
to the browser. After that, B0 can exit and implementation can move to B1.
