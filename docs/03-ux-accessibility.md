# 03 · UI/UX and accessibility design specification

## Design principles
Accessible-first, calm financial interface; no decorative charts or dense card grids on critical paths. Native semantic HTML before custom widgets. Design for one task per screen, obvious Back and Cancel, predictable headings and focus. Audio is opt-in, not autoplay; use headphones/private mode; never announce private balances on an unsolicited call. Do not use color alone for status. Test contrast and actual interaction, not screenshots alone.

**Proposed tokens:** background #F7FAF9; surface #FFFFFF; text #172B2A; muted #405956; primary #12685F; error #A92F2F; focus #1749B1. Verify contrast at implementation. Body 16–18 px, line-height 1.5, scalable rem units; 44 px minimum internal target for touch controls; 8 px spacing scale. Visible focus outline at least 3 px; avoid sticky elements obscuring focus. Responsive 320 px to desktop, 200% zoom and 400% reflow tests. Respect reduced-motion. Use simple wordmark, no reliance on icons alone.

| Screen / route | Required content and states |
|---|---|
| `/` | Product story, demo-only notice, skip link, Start demo, How it works, accessibility settings, no real banking CTA. |
| `/demo` | Start isolated sandbox, choose customer or agent view within same scenario, reset with confirmation; two-window pairing instructions. |
| `/customer` | Balance hidden until requested, Send, Withdraw, History, language and audio settings. Loading/error/retry. |
| `/customer/send` | Recipient search/select seeded names, amount numeric entry, validation; review recipient/fee/total; approve or cancel. |
| `/customer/withdraw` | Cash and expected fee entry, selected seeded agent, expiring reference; copy/read reference, status, cancel. |
| `/agent` | Demo agent identity, find assigned reference, submit amount/fee; mismatch shows rejection, no edit after approval. |
| `/customer/review/[id]` | Canonical quote with amount, fee, total, currency, agent/recipient, expiry, repeat and explicit confirm; changed quote requires fresh review. |
| `/voice` | Clearly labeled telephone simulator; keypad buttons with digits and labels, transcript, audio playback, incoming/inbound modes, repeat, cancel and timeout. |
| `/customer/history` | Authoritative sandbox status, receipt detail, copy reference, report cash issue. |
| `/evidence` | Own scenario timeline, expected vs observed outcomes, test evidence links and demo limitations. |

## Interaction contracts
Forms use associated labels and errors, inputmode appropriate to values, validation after entry/submission, focus to first invalid field or error summary. Route navigation moves focus to main heading. Dialogs use native dialog or tested accessible primitive, return focus, escape/cancel. Status messages use aria-live polite; errors announced once; never announce every character. No drag-only, gesture-only or color-only interaction. Use semantic headings, lists and table captions. Do not override screen reader navigation keys.

Review screen is the trust boundary: quote is fetched from server, not copied from local form; amount and fee stated separately and as total. Approve button label includes action and total; disabled after one click, but server enforces idempotency. Show accessible busy state, do not imply success while pending. Expiry provides restart; no silent extension or auto-approval. Cancellation remains available until commit. State changes announce a clear message and receipt link.

## Voice interaction blueprint
Inbound demo menu: choose language → 1 transfer, 2 withdraw, 3 balance, 4 repeat, 0 exit. Select saved synthetic recipient or agent by numbered list; enter amount in whole currency units with explicit decimal policy; read digits and formatted amount back; fee quote; confirm review. Keep keypad alternative, allow repeat without timeout penalties where feasible, limit retries and restart safely. Audio prompts are human-reviewed English/Hausa; use recorded or browser speech for demo, with accessible transcript and fallback if voice unavailable. Do not claim Hausa speech recognition accuracy or availability without testing.

Outbound prompt before authentication: “A transaction is waiting for your review. Use your saved official service number or the accessible app. Do not share your banking PIN or OTP.” No amount, account name, or balance in voicemail. In the simulated authenticated review, read exact cash, fee, total and agent. Reject/cancel is explicit. The simulator represents a test identity, not secure caller-ID authentication. Production voice approval remains a partner security design.

## Accessibility acceptance (WCAG 2.2 AA target)
Verify keyboard operation and focus order, text alternatives, contrast 4.5:1 normal text and 3:1 large text/UI boundaries where applicable, resize/reflow, status announcements, accessible names/roles/values, error identification and prevention for financial transactions, accessible authentication (password manager/paste allowed; no mandatory cognitive puzzles), target size and consistent help. Check TalkBack/Chrome Android, NVDA/Firefox or Chrome Windows if available, VoiceOver/Safari if available. Automated axe scans complement manual tests; report untested combinations. Do not claim full conformance solely from automated checks.

## UX deliverables and handoff
Before B1, sketch low-fidelity mobile and desktop layouts for each route and the phone menu; map each to FR01–FR09. Create one component inventory: Button, TextField, MoneyField, StatusMessage, ReviewSummary, Dialog, LanguageSelector, Receipt, StepHeading and Keypad. Define idle, focus, disabled, busy, invalid and error states. Prototype the customer transfer, wrong-amount cash-out, corrected cash-out, voice review and expired quote. Test with keyboard and at least one actual screen reader before visual polish. Review Hausa wording with a native speaker familiar with financial terms; locale file keys must be shared, no hardcoded translated strings scattered across components. Do not claim translated prompts are validated until review occurs.
