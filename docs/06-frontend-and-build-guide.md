# 06 · Frontend and implementation guide

## Repository structure
```text
hearmypay/
  app/                  # Next.js routes and layouts
    (public)/
    (demo)/customer/
    (demo)/agent/
    (demo)/voice/
    api/v1/
  components/           # accessible reusable UI
  features/             # transfers, cashout, voice, receipts
  lib/domain/           # money, intents, state machine
  lib/server/           # session, authz, repo, service, config
  lib/adapters/         # sandbox payment, simulator voice
  locales/en.json
  locales/ha.json
  migrations/           # schema, grants, RLS, atomic posting
  tests/unit/
  tests/integration/
  tests/e2e/
  docs/                 # specifications and evidence
  public/audio/         # reviewed prompts, licensed assets
  amplify.jsonc
  .env.example
  AGENTS.md
  README.md
  LICENSE
```

Use TypeScript strict, ESLint, formatting, npm lockfile, Zod or equivalent runtime schemas, Vitest for domain tests, Playwright for e2e and axe-core for automated accessibility checks. Verify versions and commands locally. Keep server-only modules out of client bundle; no duplicate transaction business logic in React. Use server fetch for authoritative data, client state only for form inputs and UI. Cache public static assets; never cache account or receipt data in service worker, browser storage or CDN. Use `Cache-Control: no-store` for personalized requests. No offline financial execution.

## Build order and acceptance checkpoints
| ID | Implementation | Exit evidence |
|---|---|---|
| B0 | AWS CLI, official skill, Next.js scaffold, local backend, hello world preview | CLI evidence, preview smoke, SDK/RPC feasibility and budget checked. |
| B1 | Theme, routes, semantic shell, locale, accessible controls | Keyboard navigation, contrast and mobile layout smoke. |
| B2 | Session/role isolation, seeds, migrations, constraints | Two sessions cannot see or mutate each other; role tests pass. |
| B3 | Intent, quote, state machine, idempotency, atomic ledger | Unit/integration tests; balanced ledger and concurrent approval. |
| B4 | Customer transfer/review/history | Complete synthetic transfer, receipt accurate, failure paths accessible. |
| B5 | Agent request, cash-out and mismatch | Two windows; correct cash + fee, altered amount/fee denied. |
| B6 | IVR simulator and audio | Keypad/voice review, repeat, cancel, timeout, duplicate events; same backend. |
| B7 | Handover, disputes and evidence | Cash confirmation separate; sanitized own timeline; reproducible scenarios. |
| B8 | QA, security, accessibility testing and cost check | Release matrix completed; unresolved blockers fixed or disclosed. |
| B9 | Production demo URL, public repo, article and video | Incognito end-to-end smoke and official checklist. |

**Command baseline (run only after reviewing generated files):** `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:integration`, `npm run test:e2e`, `npm run build`. Define these scripts in package.json before relying on them. Pin dependencies and CI Node version. Keep local mock separate from integration test; integration tests must use real local database constraints, not only mocked repositories.

## Agent working agreement
Read all docs and AGENTS.md first. Inspect existing git status, lockfile, repo structure, current AWS skill instructions and local runtime. Produce a short plan for one B-stage. Do not overwrite user changes, run destructive commands, publish or deploy to production without approval. Implement minimal scope with tests. Run actual verification and report commands, exit codes, changed files, risks and remaining work. Never fabricate successful tests or screenshots. No real credentials or personal information in prompts, repo, fixtures, screenshots or logs. Ask before new paid services, public phone callbacks or infrastructure changes. Follow the official Amplify skill; do not improvise CLI syntax.

**Initial agent prompt:** “Implement B0 only using the HearMyPay documentation. Install/use the official AWS Amplify agent skill after checking prerequisites. Inspect and scaffold the project, configure strict TypeScript, verify managed backend access and prove one atomic transaction in local PostgreSQL. Use synthetic data only. Do not add product features or deploy production. Run the relevant commands, record outputs with secrets redacted, and report blockers. Stop at the B0 exit gate for review.”
