# 09 · Project management and competition submission

## Schedule reset (current date 21 December 2026)
There are 25 calendar days until January 15, not the earlier 37-day estimate. Internal submission target January 13. The overview lists Jan 15 11:59 PM PST (Jan 16 08:59 WAT); check Rules tab directly before final submission and use earlier date if discrepancies. Solo developer: cap work in progress at one stage. Product owner, engineer, QA and release roles are all the developer; user participants and advisers are collaborators, not claimed team members.

| Date | Deliverable | Exit gate |
|---|---|---|
| Dec 21–23 | Problem interviews in parallel with B0 spike | Evidence log; AWS skill and local backend working; atomic path proven. |
| Dec 24–26 | B1/B2 design shell, session isolation and schema | Accessible navigation; cross-session tests. |
| Dec 27–30 | B3/B4 transaction engine and transfer | Atomic ledger, review/receipt and negative tests. |
| Dec 31–Jan 3 | B5/B6 cash-out and telephone simulator | Mismatch rejected, corrected cash-out, dual channel end-to-end. |
| Jan 4–6 | B7 evidence, dispute, basic localization | Functional complete P0 on preview. |
| Jan 7–9 | User testing, security/QA and fixes | Actual results and prioritized fixes; cut P1 if blocked. |
| Jan 10–11 | Deployment and release smoke | Public sandbox, repo/license, instructions and costs. |
| Jan 12–13 | Video, 500+ word article, final audit and submit | Links verified, official terms checked, submission receipt saved. |
| Jan 14–15 | Contingency only | Fix regressions; do not add new features. |

## Backlog and process
Issue template: ID, problem, requirements, scope/non-scope, acceptance tests, dependency, security/accessibility notes, evidence. Branch `feat/<short-name>` or `fix/<short-name>`; one focused PR per stage, self-review diff, run tests before merge, use conventional commit if desired. Board: Backlog → Ready → In progress → Review/Test → Done. No task Done without actual evidence. Keep ADR and changelog. Daily 10-minute review: completed, next gate, risk, budget. Avoid unnecessary refactors, paid integrations and fake claims. If Dec 30 core ledger not working, cut AI, P1 dispute polish and live voice; retain both core workflows and simulator.

| Risk | Trigger / mitigation |
|---|---|
| No financial partner | Default sandbox; publish integration contract and limitations. |
| No live telephony number | Working simulator with actual state and prerecorded prompts; no false live claim. |
| User access delayed | Recruit early; report limited sample honestly, use accessibility experts/manual tests where available. |
| Gen 3 SDK/atomic RPC unknown | B0 spike; supported transactional server connection or documented Lambda fallback. |
| Name conflict | Working title only; check trademark before commercial use. |
| Scope/time | Freeze P0; daily gates; reserve submission buffer. |
| Cloud limits or unexpected bill | Free plan and quota review; disable optional services; stop if unauthorized charge. |
| Data exposure | Synthetic-only, isolation tests, incident stop switch and redaction. |

## Official judging and submission readiness
AWS overview requires official skill usage proof, free-tier Amplify deployment, working public URL, GitHub repo/README, video under three minutes, 500+ word article, one category tag and original previously unpublished app. [S1] The complete Rules tab may have further legal and video/license requirements; current browser extraction returned overview rather than full legal text. Read the signed-in Rules tab and confirm any hashtag, verbal mention, video format, OSI license, entry count, country/age and deadline details before publishing. Use MIT or Apache-2.0 for independently owned code, preserve third-party license notices and read Builder Terms; posting source-code text has separate MIT-0 terms. [S2] Keep user data and credentials out of public artifacts.

| Criterion (25% each) | Evidence to provide |
|---|---|
| Innovation | Exact transaction binding across web/IVR, independent confirmation, prior-art comparison, architecture and tamper tests. |
| Craft | Accessible responsive flow, atomic DB, failure states, reproducible README, actual deploy URL. |
| Usefulness | Consented local research, task completion counts, barriers addressed and limitations. |
| Story | Clear before/after demo, genuine aha moment, lessons and cost; no invented metrics. |

**Demo storyboard (target 2:45):** 0:00–0:25 explain observed problem and target user; 0:25–0:55 show accessible send with synthetic funds; 0:55–1:35 create cash request 5,000 + 100, agent enters 10,000, engine denies; 1:35–2:10 corrected request and simulated telephone readback, explicit approval and receipt; 2:10–2:30 show ledger/audit and accessibility results; 2:30–2:45 AWS deployment, actual cost, global adapter vision and sandbox disclosure. Caption and transcribe video; get consent for voices/faces. Mention competition and include `#AWSAmplifyCompetition` as conservative submission preparation, verify precise requirement in Rules.

**Article outline (write after build):** 80 words problem and target users; 100 user workflow and innovation; 100 architecture and skill evidence; 100 real implementation challenge/aha; 80 actual testing results and limitations; 60 community tip/resource; 60 lessons/next steps; 50 actual run cost and links. Include actual URLs, repo setup and test evidence. No draft numbers as actual results. README: purpose, demo-only warning, user flows, architecture, prerequisites, install/run/test, migrations, AWS deploy, accessibility results, security model, known limitations, license and contribution notes.

## Final acceptance checklist
- [ ] Official rules and eligibility checked in account; one Social Good category; deadline confirmed.
- [ ] Amplify skill install and use evidence captured; public Amplify URL works incognito.
- [ ] Repo public, license and README, reproducible instructions, secret scan clean.
- [ ] Core transfer and cash-out scenarios, amount/fee tamper and voice simulator actually work.
- [ ] User research/test results with limitations; no fake partnership or real-money claim.
- [ ] 500+ word article, under-3-minute captioned video, actual cost and links.
- [ ] Published submission confirmed and screenshot/receipt saved; monitor through judging.
