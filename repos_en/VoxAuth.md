# VoxAuth — Login and transaction approvals on a paired device

**Repo:** https://github.com/Falknat/VoxAuth · **Language:** Go · **License:** MIT

## What does it do?
VoxAuth asks a user to approve an important site action on a phone or computer. Instead of typing a code, they see a title, IP, country or payment amount and allow or deny it. The answer is signed by the device's key. It can cover sign-in, payments, settings, SSH and proxy access. You run the server yourself.

When a new device asks to pay, your server sends a question and the user sees details on a phone. The answer is signed with a button and device key. Your server must check signature, transaction number, amount and time rather than trust a simple "yes".

You can also use it for important settings after login, such as changing an administrator's second step. Decide what happens if a device is stolen, pairing disappears or someone accepts under pressure.

## Use cases
- Request a second approval for a new device.
- Show a payment recipient and amount again.
- Confirm an administrator setting by phone.
- Tie SSH sign-in to user approval.
- Alert someone before opening SSH from a new address.
- Ask an administrator before deleting an important customer record.
- Confirm a setting with a known device without typing a code.

## Pros
- **The action is visible:** users see more than a six-digit code.
- **A signed answer:** later you can check which paired device decided.
- **Many platforms:** Android, iOS, Windows, macOS and Linux apps exist.
- **No outside SMS service;** you use your server, and the license is MIT.
- **Buttons can match the action:** show up to three clear choices instead of making users trust a vague screen.
- **Linked records are visible:** allowed IP or proxy access may show a timer, with options to extend or revoke it.
- **The sample stays local:** `vauth1:demo` tests pairing, signed answers and refusal before your site is ready.
- **Device keys are separate:** the app aims to keep private keys in protected system storage, while a site sees verification data.
- **It is not phone-only:** it supports three major desktop systems as well as mobile, avoiding dependence on SMS alone.

## Cons
- **Very new security software:** it is at 0.1, and no independent security audit was found in the README.
- **Not a standard passkey:** it does not automatically give WebAuthn's browser check of the site address.
- **Mistaken approval is still possible:** users may accept without reading, so limit repeated requests.
- **Recovery is your job:** plan for a lost phone, backup and administrator access.
- **Detailed API documentation is in Russian;** do not use the example's certificate-disabling `-k` option in production.
- **Address checking may be missing:** an approval page saying "bank" does not let a user verify which site the server checked. Phishing risk remains.
- **Approval fatigue is real:** many equal vibrations train people to accept without reading. Use it for important steps only.
- **An offline device stops work:** decide how long a server waits and how someone proves access another way.
- **The app still needs review:** open code alone does not prove safe key storage and pairing.

## Repo health
- **Data as of 2026-12-30:** Stars: **343** · Forks: **8** · Open issues/PRs: **0** · Last commit: [2026-12-17](https://github.com/Falknat/VoxAuth/commit/f33a7fee3a3bede3ce05a864877b6eecaeec5716) · Latest release: [v0.1](https://github.com/Falknat/VoxAuth/releases/tag/v0.1) (2026-12-11) · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/Falknat/VoxAuth)
- Assessment (2026-12-30): **early stage** — opened on December 11, 2026, last changed December 17. The documentation was reviewed; no security testing was done.

## Best practices
- **Scenario:** Pilot → **How to use:** On a low-risk action, test approval, denial, timeout and a lost device.
- **Scenario:** Payment → **How to use:** Bind amount, currency, recipient and a unique transaction ID to the signed request.
- **Scenario:** Sign-in → **How to use:** Limit requests per account, provide recovery codes and tell users about unexpected prompts.
- **Scenario:** Example project → **How to use:** Test accept, reject, timeout and repeated requests. Confirm that each has a unique server record.
- **Scenario:** Checking signatures → **How to use:** Do not read only `button: allow`. Match user, device, request number, amount, expiry and key signature on the server.
- **Scenario:** Payment → **How to use:** Show recipient, currency and last four digits. Refuse an old signature if the amount changes and make another request.
- **Scenario:** Lost phone → **How to use:** Write two recovery paths and support steps. Help staff should not accept every caller asking to pair a new device.
- **Scenario:** Request limit → **How to use:** Send only a few requests per user each minute. Repeated alerts make accidental approval more likely.
- **Scenario:** Security pilot → **How to use:** Have an independent specialist inspect pairing, signatures and revoked devices. Try a small user group before real money.

## Alternatives
- **WebAuthn / passkeys** — If you want a phishing-resistant standard for web sign-in.
- **TOTP** — If an offline, common second step is enough.
- **Duo** — If you need company support, management and audits.
- **YubiKey** — If you want a physical key with stronger protection against fake sign-in pages.
- **Authelia** — If central second-step protection for apps on your server is enough.

## Verdict summary
- ✅ **Use:** If your security team can assess a pilot that shows action details on a second device.
- ❌ **Skip:** If you need bank-level protection, standards compliance, or a ready recovery and support process today.
