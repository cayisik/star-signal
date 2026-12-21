# CCBaga — Desktop toolkit for managing Claude identities, browser fingerprints, and region settings (high ToS risk)

**Repo:** https://github.com/liseami/CCBaga · **Language:** Rust + Tauri (React UI) · **License:** MIT

## What does it do?
A macOS/Linux/Windows desktop toolkit consisting of two applications. **CCBaga-A** archives and switches local Claude identities, adjusts system language/timezone/region, manages Claude Code CLI installation, and runs "real environment" checks. **CCBaga-B** runs with a separate Fingerprint Chromium profile to rotate browser fingerprints (seed, language, timezone), returning measurements back to the main app via a local session. Its stated purpose is helping users living or traveling abroad manage their own Claude identities and environment; the project states it prohibits usage that violates Anthropic's ToS.

## Use cases
- Switching between your own local Claude accounts (archiving/restoring identities).
- Reconfiguring the browser environment (language, timezone, fingerprint) for a selected region.
- Detecting and uninstalling/reinstalling the Claude Code CLI (npm/bun/Homebrew/WinGet).
- Verifying that browser and machine settings actually match via a "measure–verify" flow.
- Comparing network egress (IP/location) against the system language.
- "Skill" package for agent-assisted network/VPS setup.

## Pros
- **Native and cross-platform:** Tauri + Rust; macOS 12+ (Apple Silicon), Linux x86_64 (GTK3/WebKitGTK 4.1), Windows 10/11 x64; DEB/RPM/AppImage/NSIS/DMG packages.
- **Two-app separation:** identity management and the isolated browser profile are separated; modification and verification are distinct steps.
- **Transparent data boundaries:** identities are local; secrets are kept out of UI/logs/CLI args; it documents that network checks make live requests to ipwho.is/ipapi.co.
- **Active development:** 157 commits, 11 contributors, 48 merged PRs, 4 releases; 36k downloads.
- **Bilingual UI and documentation:** English/Chinese; usage instructions and Linux/Windows setup limits are in separate docs.
- **Upfront about platform limits:** no Intel macOS or Linux ARM64 support; unsigned Windows warning (SmartScreen) is explicitly documented.

## Cons
- **ToS/account ban risk (most critical):** combining identity switching + fingerprint rotation + region spoofing can be flagged under terms of service as "bypassing regional restrictions / multi-accounting." Even though the project says "ToS violations are prohibited," the tool sits very close to that line by nature; account loss and payment issues fall on the user. Open issue #75 ("browser cannot log in, did Anthropic notice the project?") is a concrete sign of this risk.
- **Data loss bug:** #76 — deleting an identity leaves the browser context orphaned, making profile data inaccessible.
- **Fingerprinting arms race:** spoofing based on Fingerprint Chromium is no permanent guarantee against site/bot detection; misconfiguration can make your setup look even more "suspicious."
- **Privacy nuance:** network checks send your IP to third-party geolocation services; the "Skill" component connects to the user's VPS; the agent provider processes the data.
- **Platform limits:** no Intel Mac or Linux ARM64; Windows package is unsigned; changing timezone on macOS requires admin privileges; some features require Accessibility permission.
- **Single-vendor dependency:** changes to Anthropic's auth/CLI behavior can break the tool; no official support, independent project.
- **Trust model:** the identity vault and browser profile store sensitive data locally; do not run on a corporate machine without auditing the source code.

## Repo health
- **Live (2026-12-03):** Stars: **3,839** · Forks: **389** · Open issues/PRs: **19** · Last push: 2026-11-15 · Latest release: **v0.2.50** (2026-10-28)
- Last commit: **November 1, 2026** · Stars: **3,428** · Forks: 350 · Open issues: **3** (7 including PRs) · Open PRs: 4 · Merged PRs: 48
- Latest release: **v0.2.50 (October 28, 2026)**, 4 total · 157 commits · 11 contributors · 36,280 downloads
- Assessment: **active** — high release and download volume; however, ToS risk and single-platform dependency limit production/enterprise adoption.

## Best practices
- **Scenario:** Managing only your own account → **How to use:** Archive the identity and back up the working directory before making changes; use fingerprint/region switching for environment consistency rather than account security.
- **Scenario:** ToS compliance → **How to use:** Do not use to bypass regional restrictions, manage multiple accounts, or evade payments; consult legal/compliance before any corporate use.
- **Scenario:** Privacy → **How to use:** Run network checks deliberately; be aware of which IP is sent to third parties; only run the Skill/VPS step on a server you trust.
- **Scenario:** Windows/macOS installation → **How to use:** Download only from official Releases; verify the source in Windows SmartScreen; move both apps to Applications on macOS.
- **Scenario:** Maintenance → **How to use:** Back up identities/profiles before updating; read release notes, as the profile format can change.

## Alternatives
- **Official Claude app/CLI** — manage identities and sessions the official way; zero ToS risk.
- **Separate user profile / OS user** — the supported way to isolate identities and browsers.
- **Firefox Multi-Account Containers** — per-site session isolation; does not rotate fingerprints.
- **Brave/Ghostery** — ad and tracker blocking; not identity management.
- **1Password / pass** — credential vault; no session or fingerprint management.
- **Legal counsel** — for regional access/account policy questions; no tool replaces that.

## Verdict summary
- ✅ **Use it if:** You are only managing local identities/environments for your own account, have read the ToS and accept the risk, and use macOS Apple Silicon or Windows x64/Linux x86_64.
- ❌ **Skip it if:** You intend to bypass regional restrictions, run multi-account setups, or evade payments; need enterprise compliance; are on Intel Mac/Linux ARM64; cannot risk data loss; or cannot accept an unsigned Windows package.
