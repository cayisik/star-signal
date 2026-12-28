# VoxAuth — Login and transaction approvals on a paired device

**Repo:** https://github.com/Falknat/VoxAuth · **Language:** Go · **License:** MIT

## What does it do?
VoxAuth displays details from your site on a phone or desktop. The user approves or denies the request and the app signs the response with a device key.

## Use cases
- Confirm a login from a new browser.
- Show the payment amount for confirmation.
- Confirm a sensitive account change.

## Pros
- Pair multiple projects using QR codes.
- Each project can require biometrics before accepting an answer.
- In simple mode one endpoint on your site replaces a dedicated VoxAuth server.

## Cons
- Your site handles storage in simple mode.
- You need an independent recovery plan for lost devices.
- The detailed API reference is in Russian.

## Repo health
- **Data as of 2026-12-28:** Stars: **344** · Forks: **8** · Open issues/PRs: **0** · Last commit: [2026-12-17](https://github.com/Falknat/VoxAuth/commit/f33a7fee3a3bede3ce05a864877b6eecaeec5716) · Latest release: [v0.1](https://github.com/Falknat/VoxAuth/releases/tag/v0.1) (2026-12-11) · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/Falknat/VoxAuth)
- Assessment (2026-12-28): Early v0.1 release. An empty issue queue provides no assurance of a security audit.

## Best practices
- **Scenario:** Pilot → **How to use:** Try both approval and rejection in the built-in test project.
- **Scenario:** Payments → **How to use:** Display amount, currency and recipient together on the approval screen.

## Alternatives
- **WebAuthn** — for browser-based passkey login.
- **TOTP** — for generating one-time codes offline.

## Verdict summary
- ✅ **Use:** If you are piloting transaction review on a second device.
- ❌ **Skip:** If you need sign-in using only standard browser capabilities.
