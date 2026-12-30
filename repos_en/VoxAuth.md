# VoxAuth — Login and transaction approvals on a paired device

**Repo:** https://github.com/Falknat/VoxAuth · **Language:** Go · **License:** MIT

## What does it do?
VoxAuth asks a user to approve an important site action on a phone or computer. Instead of typing a code, they see a title, IP, country or payment amount and allow or deny it. The answer is signed by the device's key. It can cover sign-in, payments, settings, SSH and proxy access. You run the server yourself.

## Use cases
- Request a second approval for a new device.
- Show a payment recipient and amount again.
- Confirm an administrator setting by phone.
- Tie SSH sign-in to user approval.

## Pros
- **The action is visible:** users see more than a six-digit code.
- **A signed answer:** later you can check which paired device decided.
- **Many platforms:** Android, iOS, Windows, macOS and Linux apps exist.
- **No outside SMS service;** you use your server, and the license is MIT.

## Cons
- **Very new security software:** it is at 0.1, and no independent security audit was found in the README.
- **Not a standard passkey:** it does not automatically give WebAuthn's browser check of the site address.
- **Mistaken approval is still possible:** users may accept without reading, so limit repeated requests.
- **Recovery is your job:** plan for a lost phone, backup and administrator access.
- **Detailed API documentation is in Russian;** do not use the example's certificate-disabling `-k` option in production.

## Repo health
- **Data as of 2026-12-30:** Stars: **343** · Forks: **8** · Open issues/PRs: **0** · Last commit: [2026-12-17](https://github.com/Falknat/VoxAuth/commit/f33a7fee3a3bede3ce05a864877b6eecaeec5716) · Latest release: [v0.1](https://github.com/Falknat/VoxAuth/releases/tag/v0.1) (2026-12-11) · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/Falknat/VoxAuth)
- Assessment (2026-12-30): **early stage** — opened on December 11, 2026, last changed December 17. The documentation was reviewed; no security testing was done.

## Best practices
- **Scenario:** Pilot → **How to use:** On a low-risk action, test approval, denial, timeout and a lost device.
- **Scenario:** Payment → **How to use:** Bind amount, currency, recipient and a unique transaction ID to the signed request.
- **Scenario:** Sign-in → **How to use:** Limit requests per account, provide recovery codes and tell users about unexpected prompts.

## Alternatives
- **WebAuthn / passkeys** — If you want a phishing-resistant standard for web sign-in.
- **TOTP** — If an offline, common second step is enough.
- **Duo** — If you need company support, management and audits.

## Verdict summary
- ✅ **Use:** If your security team can assess a pilot that shows action details on a second device.
- ❌ **Skip:** If you need bank-level protection, standards compliance, or a ready recovery and support process today.
