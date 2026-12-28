# 08 · AWS deployment and operations

## Verified platform direction (21 December 2026)
AWS Amplify Gen 3 documentation describes a managed PostgreSQL 17 backend, Auth, PostgREST-compatible API and server code via framework routes. Official agent setup requires AWS CLI v2, Node.js 24+, credentials and appropriate permissions. Local backend uses Docker or Finch. [S3–S5] Verify region availability, account access, SDK interfaces and actual free-plan quotas before creating cloud resources. Use Basic/free plan to satisfy the competition. No assumption that unrelated services or telephony are free.

## Deployment sequence
1. Create or access your AWS account, enable MFA on root, use a least-privilege developer identity (no root access keys), review plan and budget. AWS CLI install via official guide. Install Node 24+ and Docker/Finch; confirm local runtime.
2. Run `aws --version`, `aws amplifygen3 help`, `node --version`, `docker info`; authenticate with `aws login` or `aws sso login` if IAM Identity Center. Verify `aws sts get-caller-identity`. Keep account IDs out of public screenshots where possible.
3. Run `aws agent-toolkit add-skill --skill-name aws-amplify`; restart agent and capture redacted proof of install and actual usage. If tool unavailable, follow official install prerequisites rather than guessed commands.
4. Scaffold Next.js with pinned versions. In existing app, use agent-guided `aws amplifygen3 local init --type fullstack` or `aws amplifygen3 local backend add` as appropriate; do not blindly recreate an existing configuration. `aws amplifygen3 local run` starts local backend and app; generate migrations using `aws amplifygen3 local migration create --description "initial schema"`, implement SQL and apply using `aws amplifygen3 local migration apply`.
5. Verify access rules, migrations and posting transaction locally. Commit `amplify.jsonc` and `migrations/`; do not commit `.secrets/`, `.amplify/`, `amplify.local.json`, `.env*` except sanitized `.env.example`, or cloud tokens. Store deploy vars/secrets through documented `aws amplifygen3 var set` procedure; verify current help and target environment. Server secrets never use NEXT_PUBLIC prefix.
6. With approval, create Amplify app if needed (`aws amplifygen3 create --name hearmypay`), then `aws amplifygen3 deploy` to preview. Inspect output, capture real URL, run smoke tests. Do not publish sample URL as actual deployment. Confirm public demo route can be reached without requiring personal account or judge credentials.
7. Run all checks and obtain explicit approval before `aws amplifygen3 deploy --env production`. Here production means publicly deployed sandbox only. Never enable live payments. If preview access control blocks judges, use the supported public configuration with approval; never expose private environments. Record actual public URL and deployed commit.
8. Monitor Amplify usage, errors, backend state and billing throughout judging. Free backend may pause after seven idle days; official docs describe `aws amplifygen3 backend resume` to resume. Check service manually before submission and during judging; don't generate artificial traffic to evade limits. Keep demo available through judging, including finalist revision period if applicable. [S6]

## Configuration and cost controls
| Key / control | Policy |
|---|---|
| APP_MODE | `sandbox` only; fail closed if any live mode requested. |
| SESSION_SECRET | Server-only generated secret; rotate on compromise. |
| Provider credentials | None by default; optional test-only keys server-side and separate from production. |
| VOICE_MODE | `simulator`; optional `allowlisted-test` with fixed verified developer number, explicit cost approval and maximum calls. |
| DEMO_LIMITS | Server-enforced session lifetime, operation and amount caps; global request quota; prevent public call abuse. |
| Amplify envs | local, preview, production (public sandbox); no extra paid environments. |
| Budget | $0 target for required app within verified free allowances; no paid plan upgrade or third-party charge without approval. AWS Budgets alerts are not hard caps. |

The published Gen 3 Basic plan is $0 monthly with limited compute, transfer and database usage. Current docs list 5 vCPU-hours compute including builds, 100 GB transfer, 100 backend BCU-hours per backend and database storage limits; verify in account before deploying. [S6] Keep builds selective; avoid extra services, real voice, paid LLMs and domains. Record actual cost from console; report separately any telephony/AI fees, even if credits cover them. Do not claim zero cost without evidence.

## CI and operations runbook
CI on pull requests: install locked packages, lint/typecheck, unit tests, local DB integration and Playwright e2e, build, secret/dependency scans. No deploy credentials in fork PRs. For cloud CI follow official Amplify GitHub Actions guide using OIDC where supported; manual deployment is acceptable and lower risk for a solo entry. Review migration compatibility before deploy. Production promotion is manual. On error inspect redacted server logs, correlation IDs and ledger invariants; pause entry creation if incident; restore known-good build or forward-fix migration, never delete database without explicit approval. Preserve incident record. Monitor costs and backend paused state. After judging and any required retention, delete resources only with approval and export non-sensitive evidence first.
