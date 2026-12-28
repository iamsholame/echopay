# 01 · Product requirements document
Version 1.0 | 21 December 2026 | Proposed baseline | Individual submission

## Product charter
HearMyPay is an accessible financial interaction and transaction authorization prototype for blind and low-vision people. It is not a bank, wallet holding real funds, payment processor, or live fraud prevention service. The first market is Nigeria; the reference users speak English or Hausa and may use a basic phone. The architecture must permit country-specific payment and telephony adapters later. Category: Social Good. Working name pending trademark clearance.

**Problem.** Some banking applications, ATMs and agent-operated POS interfaces require visual interaction or inaccessible authentication. A customer may need a third party to read a balance, enter a recipient or verify cash withdrawal amounts. This can compromise privacy and independence. Smartphone-only solutions exclude some users; text USSD is not necessarily accessible to a blind basic-phone user. Voice telephony can remove the mobile-data dependency but still requires a mobile network and backend connectivity.

**Product promise.** Independently initiate, review, authorize and verify a transaction using an accessible channel. The signature workflow compares customer intent with an agent's request and binds approval to exact cash, fee, currency and agent details. In the integrated sandbox, an altered request cannot debit the ledger.

**Primary users.** Blind and low-vision adults using TalkBack/VoiceOver or a basic keypad phone. Secondary users: participating POS agents; fintech integration engineers; judges running synthetic demos. Do not assume that all blind users prefer voice; support keyboard, screen reader and text controls.

**Evidence status.** The problem has been documented in Nigerian accessibility reporting and previous research discussed during discovery. International precedent includes accessible payment authorization and feature-phone banking. Our specific market gap, frequency of loss, willingness to adopt and comparative effectiveness are unvalidated. No users, financial partnerships or test results are claimed.

## Scope and acceptance
| ID | Priority | Requirement and acceptance |
|---|---|---|
| FR01 | P0 | Start isolated demo session with synthetic customer/agent; no personal data or real credentials required. |
| FR02 | P0 | Accessible balance/history; only user's sandbox ledger, correct currency and final status announced. |
| FR03 | P0 | Transfer to seeded recipient; verified sandbox name, amount, fee, total; explicit review and approval. |
| FR04 | P0 | Customer creates withdrawal intent, including agreed fee; agent submits using expiring reference. |
| FR05 | P0 | Detect amount, fee, currency, agent or expiry mismatch; prevent execution, preserve audit reason. |
| FR06 | P0 | Simulate outbound call and inbound IVR with English/Hausa, repeat/cancel, keypad input and private review; label simulation. |
| FR07 | P0 | Approve exact immutable quote; consume authorization once; atomic sandbox debit/credit, no negative balance. |
| FR08 | P0 | Receipt generated only from committed ledger; cash handover separately reported; accessible rejection/pending states. |
| FR09 | P0 | Accessible app and agent portal deployed publicly on Amplify; private test data isolated across sessions. |
| FR10 | P0 | Evidence dashboard or scenario runner shows actual test results and audit trail for own session. |
| FR11 | P1 | Optional real outbound test call to developer-controlled allowlisted number, capped and generic notification only. |
| FR12 | P1 | Discrepancy report, optional administrative speech parsing with confirmation, configurable locale/currency. |
| FR13 | Later | Real payment network, bank/ATM integrations, production feature-phone authentication, USSD, live customer cash, KYC and dispute settlement. |

## User journeys and outcome definitions
**Transfer:** Select recipient from seeded directory → enter amount → server quotes fee → accessible review → authenticated explicit approval → atomic simulated settlement → receipt. Invalid input, ambiguity, expired quote or insufficient funds must stop execution. No live bank account lookup.

**Cash-out:** Customer chooses amount and agreed fee → creates time-limited reference → agent scans/enters reference in scoped sandbox → submits amount and fee → compare against recorded intent → mismatch rejected or exact quote ready → user hears/reads details → explicit authenticated approval → sandbox debit/credit → agent reports handover and customer confirms received cash or reports discrepancy. A debit receipt never proves physical cash delivery.

**Basic phone:** Simulated inbound call creates intent using keypad/recorded prompts; outbound notification is generic until trusted review; caller ID alone never authenticates. Browser simulator represents separately enrolled test identity; it is not a claim of production phone authentication. If no real call is possible, the simulator is fully functional with actual server state and audio prompts, not a static video.

**Success measures (targets, not outcomes):** 90% independent completion across supported test tasks, with denominator and assistance recorded; all defined tamper/replay/expiry cases rejected; zero cross-session disclosure; zero duplicate ledger debits in concurrency tests; core flows tested manually with TalkBack and keyboard. Target at least five consented blind/low-vision participants, including basic-phone users if available. Record results even if targets are missed.

## Non-goals and release gates
No real funds, PAN, BVN, bank PIN, OTP, account credentials, real payment cards, customer phone lists, biometrics or diagnosis of disability. No real-money integration in public demo. No arbitrary external phone dialing. No claim of WCAG conformance, certification or financial regulatory approval before appropriate audit. No generic AI assistant as the main product. No mobile native app, custom POS hardware, full admin portal or enterprise microservices for the hackathon.

The release gate is a working public demo with all P0 flows, security tests, accessible user journeys, documented sandbox boundaries and reproducible setup. P1 can be dropped without compromising P0. Any new feature must identify its measurable contribution to judging criteria and not jeopardize release.
