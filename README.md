# HearMyPay

An accessible financial interaction prototype for blind and low-vision people.

> **Sandbox demo only.** No real funds, bank accounts, payment processors, or personal data are used. All transactions are simulated.

## What it does

HearMyPay lets a customer independently initiate, review and authorize a transfer or cash withdrawal — by keyboard, screen reader, or a simulated telephone IVR — without sharing credentials with a third party.

The core security property: an agent cannot silently alter the cash or fee amount. The customer's intent is recorded server-side; a mismatch is rejected before any ledger entry is made.

## Getting started

### Prerequisites

- Node.js 24+
- npm 11+
- PostgreSQL 17 (local, for integration tests)

### Setup

```bash
# 1. Install dependencies
npm ci

# 2. Copy and fill in env vars
cp .env.example .env.local
# Edit .env.local — set SESSION_SECRET and DATABASE_URL

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript strict check |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest) |
| `npm run test:watch` | Unit tests in watch mode |
| `npm run test:coverage` | Coverage report |
| `npm run test:integration` | Integration tests (requires DB) |
| `npm run test:e2e` | Playwright end-to-end tests |

### Database

Apply migrations in order:

```bash
psql $DATABASE_URL -f migrations/001_initial_schema.sql
psql $DATABASE_URL -f migrations/002_atomic_posting_function.sql
psql $DATABASE_URL -f migrations/003_rls_and_grants.sql
psql $DATABASE_URL -f migrations/004_seed_data.sql
```

## Project structure

```
src/
  app/           Next.js App Router routes and API handlers
  components/    Accessible reusable UI components
  features/      Feature modules (transfer, cashout, voice, receipts)
  lib/domain/    Pure domain logic (money, intents, errors)
  lib/server/    Server-only modules (db, session, config)
  lib/adapters/  Sandbox payment and voice simulator adapters
  locales/       en.json and ha.json locale strings
migrations/      PostgreSQL schema, posting function, RLS, seed
tests/
  unit/          Vitest unit tests (no DB)
  integration/   Vitest integration tests (real DB)
  e2e/           Playwright e2e and accessibility tests
docs/            Full engineering documentation
```

## Security model

- All client input is untrusted. Session, role and amount validation run server-side only.
- Ledger writes happen in a single atomic PostgreSQL transaction (`post_sandbox_transaction`). The browser cannot split or retry partial debits.
- Approvals are single-use. A consumed approval cannot execute a second time.
- Sessions are isolated. One session cannot read or write another session's data.
- No real credentials, phone numbers, bank PINs or personal data are collected.

## Documentation

See `docs/` for the full engineering specification:

- `01-product-requirements.md`
- `02-research-and-validation.md`
- `03-ux-accessibility.md`
- `04-system-architecture.md`
- `05-backend-and-security.md`
- `06-frontend-and-build-guide.md`
- `07-testing-and-release.md`
- `08-aws-deployment.md`

## Status

Currently at **B1** (theme, routes, shell, locale, components). Database wiring (B2) and atomic ledger (B3) are the next stages. See `docs/06-frontend-and-build-guide.md` for the full build order.
