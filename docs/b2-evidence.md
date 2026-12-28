# EchoPay B2 evidence

## Scope

B2 adds the session and role-isolation layer on top of the B0 database
foundation. It creates synthetic sessions with deterministic demo aliases,
stores only token hashes, enforces session and role context in server helpers,
and adds context-aware read policies with deny-by-default writes.

## Implemented

- `migrations/20261228150000_b2_session_isolation.sql` adds session context
  functions, synthetic session creation/reset primitives, operation quotas,
  and RLS policies for customer and agent reads.
- `src/lib/server/demo-session.ts` provides token generation/hashing and
  server-side checks for active sessions, ownership, roles, and quotas.
- `tests/integration/b2-session-isolation.sql` covers two sessions, seeded
  records, cross-session denial, customer/agent visibility, denied browser
  writes, quota exhaustion, and closed-session rejection.
- `tests/unit/b2-session-policy.test.ts` covers token and policy boundaries
  without a network or live service.

## Safety boundary

The database does not return raw session tokens. Client roles still receive no
direct table or mutation-function grants. The future Next.js server adapter
must authenticate the hashed cookie, call `assert_demo_context`, set the
transaction-local `echopay.*` context values, and use the scoped server
connection for all personalized reads and writes.

## Verification performed

| Check | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run test:b2:unit` | Passed with Node's native TypeScript test runner |
| `ECHOPAY_B2_APP_USER=... ECHOPAY_B2_APP_PASSWORD=... npm run test:b2` | Passed against local Amplify PostgreSQL using a temporary non-bypass local test role |
| Local migration status | B0 plus all B2 migrations applied with no drift or pending migrations |

The non-bypass role password and grants used for the local RLS run were
removed immediately after testing. No cloud resources were created and no
production database was touched.

## Remaining B2 integration item

The official Amplify Gen 3 JavaScript/Next adapter was not installed in B0
because npm registry access was unavailable. This migration and its PostgreSQL
tests are ready for that adapter; the route-level session endpoint will be
wired once the supported server adapter is available.
