# 02 · Problem research and validation

## Competitive landscape and hypothesis
Prior discovery identified SoloBanking and Òmìnira (Zenith Zecathon), Vomo and MoMo Kasa (Ghana), DrishtiPay (India), UPI 123PAY, and Kuda cardless withdrawal. Reconfirm current feature sets and original winner announcements before publishing any comparison. Do not infer absence from missing marketing documentation. A feature inspired by prior art must be independently designed and implemented; do not use proprietary code, assets, branding or claims.

| Precedent | What to investigate | Design response |
|---|---|---|
| SoloBanking | Accessible smartphone transfer and planned SDK | Treat voice transfer as supporting feature, not novelty. |
| Vomo / MoMo Kasa | Voice transfers and telephone access | Treat IVR as established technology; differentiate on exact authorization. |
| DrishtiPay / UPI 123PAY | Accessible authentication and feature phone payment | Verify overlap with amount review and cash-out. |
| Kuda and POS networks | Customer-initiated cardless cash | Test complete accessible journey; no assumption of gap. |
| European Blind Union | Customer-device review of payment amount | Use independent amount review as prior art, not a first-ever claim. |

**Hypothesis H1:** some target users cannot independently verify amount and fee at agent withdrawals. H2: ordinary calls/DTMF are usable for some basic-phone users. H3: a single authorization service across channels could reduce dependency and protect exact intent. H4: a financial partner could enforce the protocol at execution. H4 remains a production prerequisite, not evidence from our sandbox.

## Research plan (21–23 December)
Recruit voluntarily via local disability associations and personal networks in Zaria/Kaduna; no requirement to disclose diagnosis. Aim for 5–8 blind/low-vision adults across device types, 2–3 agents, and one financial integration contact if possible. Offer accessible consent in preferred language; avoid pressure, and compensate travel/time only if affordable and agreed. Never request banking credentials, statements, actual balances, real transfers or identifiable records. Do not record without separate permission.

Interview: (1) walk through the last transfer and cash withdrawal; (2) where was help needed; (3) how did you verify amount, fee, recipient and receipt; (4) what changes without data or smartphone; (5) what happened when a transaction failed; (6) which channels are preferred and why; (7) what would make independent review trustworthy? Ask agents to describe normal workflow and fees, not demonstrate on actual customer accounts. Ask payment partner about APIs, preauthorization, idempotency, amount-binding enforcement, reconciliation and dispute boundaries.

Capture anonymous participant ID, phone class, accessibility method, language, task, obstacle, frequency, self-reported consequence, current workaround, quote permission, and preference. Store notes privately; public evidence uses aggregates and separately approved anonymous quotes. Distinguish observation from participant report. Do not collect video as a condition of participation.

## Evaluation protocol
Use identical synthetic tasks before/after or compare against an accessible baseline prototype; alternate task order when possible to reduce learning bias. Give participants accessible instructions; allow normal assistive devices; moderator stays silent unless safety or requested assistance requires intervention. Record completed correctly, wrong amount, time, assistance, retry, abandonment, comprehension of fees and trust rating. Do not blindfold sighted testers as a substitute for lived experience. Report sample size, limitations and actual failures. No live-money experiments.

| Gate | Decision rule |
|---|---|
| Problem relevance | At least three independent participants report the target barrier or directly demonstrate it; otherwise refine workflow rather than inventing validation. |
| Prototype usability | Iterate on each blocking accessibility issue; publish actual completion denominator, not a national claim. |
| Commercial signal | Seek partner interest and integration feasibility; no revenue forecast without evidence. |
| Originality | Document overlapping features and concrete differences; cite sources and licenses. |

## Business and international strategy
Start with a free demo. Future model is B2B licensing/integration for licensed banks and agent networks, without extra disability surcharges; pricing and demand unvalidated. Nigeria first, then country discovery rather than simultaneous launches. Ghana/Kenya/India are illustrative markets, not planned operational integrations. Translate prompts with native reviewers; confirm local currencies, numbering, authentication, privacy and regulatory requirements. Avoid positioning accessibility as charity; measure autonomy and equal access.
