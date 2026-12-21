# Zero Breach Toolkit — Open-source scanner checking computers and phone backups for known commercial spyware traces (Pegasus, Predator, Graphite, Candiru)

**Repo:** https://github.com/interplains/Zero-Breach-Toolkit · **Language:** Python · **License:** Apache-2.0 (indicator files CC0)

## What does it do?
A read-only triage tool that searches a user's own devices for **published traces** of commercial spyware (Pegasus, Predator, Graphite, Candiru/DevilsTongue, and similar threats). On Windows/macOS/Linux it checks browser history and caches, Safari, startup items, shell history, DNS/hosts, Defender history, Win+R commands, and file fingerprints; on Android it scans collections acquired via AndroidQF, and on iPhone it scans local backups/sysdiagnose. It uses roughly 13,300 indicators (29 sources: Amnesty Security Lab, Citizen Lab, MVT, Echap) and ~900 file fingerprints, while also flagging outdated software via CISA's Known Exploited Vulnerabilities list. Designed for non-technical users with double-click apps and a UI in 27 languages, it makes no network calls during a scan, uploads nothing, and never presents a "clean" result as a guarantee.

## Use cases
- Checking devices of journalists, activists, human rights defenders, and NGO staff for known spyware traces.
- Initial triage on an executive or senior employee's phone upon suspicion; a bridge to expert analysis.
- IOC scanning on an iPhone backup or AndroidQF collection (including Cellebrite traces).
- Auditing browser, persistence, and outdated-software hygiene on Mac/Windows.
- Quick pre-check before forensic examination; obtaining a report without altering evidence.
- Training/workshops: teaching spyware indicators and coverage limits (hands-on with a test sample).

## Pros
- **Easy to use:** double-click apps for Windows/macOS/Linux, step-by-step guide, 27 languages; a workflow requiring no Python knowledge.
- **Broad, attributed coverage:** 13,300 indicators / 29 sources + ~900 file fingerprints; every entry is sourced and refreshed via `--update`. Windows browsers (Chrome/Edge/Brave/Firefox/Tor…), macOS Safari, Linux Snap/Flatpak, AndroidQF, iPhone backups, and Cellebrite traces are handled individually.
- **Privacy-first design:** zero network requests during scanning, no uploads, Python network calls blocked; only temporary database copies and the report you request are written.
- **Honest reporting:** every finding includes evidentiary strength (reference / inventory / execution record) and "areas unable to be checked"; clean results are not framed as "you are safe."
- **Prevention layer:** flags outdated Chrome/Firefox/Acrobat/Office/Windows/macOS versions via CISA KEV; exploited vulnerabilities are a common spyware entry vector.
- **Transparency and verifiability:** full JSON dump of all checks via `--describe`, machine-readable `--json` report, `SKILL.md` (for assistants), COVERAGE/METHODOLOGY/PRIVACY docs, signed checksums, and build verification via `gh attestation verify`.
- **Open license and active maintenance:** Apache-2.0 code, CC0 indicators; 22 releases in 10 days, 147 test files, CI (test/programs/verify-release).

## Cons
- **Only finds published traces:** new or target-specific custom spyware will be missed; traces may be purged within weeks. False negative rate is structurally high; a "green" result is not proof of safety.
- **Bug history in prior versions:** 2.0.0–2.0.2 could show a green "no traces found" even on unreadable phones; fixed in 2.0.3. Therefore **2.0.3+ (stable 2.0.4)** must be used; 2.0.5 is still a pre-release for testing.
- **Signing/antivirus friction:** Windows and macOS packages are not signed by Microsoft/Apple; SmartScreen/Gatekeeper throw warnings, Defender deletes the exe in some versions (#38), and VirusTotal sandboxes flag it as malicious (#41). SignPath signing only started recently; users may have to add exclusions.
- **Platform limits:** on macOS, Full Disk Access is required for Safari and the app does not run over SSH/remote sessions; it does not scan Android directly, requiring an AndroidQF collection first (USB debugging); on iPhone, it only inspects local backups/sysdiagnose—not a full filesystem dump.
- **Evidence and privacy risk:** reports may contain usernames, file paths, browsing history, SMS senders, and message snippets; sharing a raw report risks privacy (`--share-json` is summary-only). Does not replace chain-of-custody forensics or expert review.
- **No independent validation:** detection accuracy (FP/FN) has not been proven in a published benchmark; bugs were reported in real Mac tests (#33, #37). The optional YARA-X module can crash Python on macOS 3.9 (#37).
- **Young and near single-author:** created October 25, 2026, 3 contributors, 69 commits; rapid release cadence carries regression risk. No long-term maintenance guarantee.
- **False sense of security:** blocklists (`dist/`) are not detection; not a substitute for general antivirus/EDR. If a targeted attack is suspected, seek expert help (Access Now/Amnesty) first.

## Repo health
- **Live (2026-12-03):** Stars: **5,414** · Forks: **563** · Open issues/PRs: **5** · Last push: 2026-11-26 · Latest release: **v3.0.2** (2026-11-14)
- Last commit: **November 3, 2026** · Stars: **4,439** · Forks: 471 · Open issues: **7** · Open PRs: 0 (merged: 2) · 69 commits · 3 contributors
- Latest stable release: **v2.0.4 (November 1, 2026)**; 22 total releases · 9,338 downloads · ~12 MB repo · 147 test files
- First commit/release: October 25 / October 27, 2026 · Assessment: **active but very young** — fast fixes and a transparent changelog are positive; a single primary maintainer and 10-day history do not offer production assurance.

## Best practices
- **Scenario:** Suspected targeted attack → **How to use:** Contact Access Now Digital Security Helpline or Amnesty Security Lab first; scanning can leave traces on the device. Run the tool only as supplementary triage under expert guidance.
- **Scenario:** Installation → **How to use:** Download only from the official Releases page; verify with `gh attestation verify <dosya> --repo interplains/Zero-Breach-Toolkit` and SHA256/`SHA256SUMS*.asc`. Choose stable **2.0.4** (2.0.5 is pre-release), and do not use 2.0.0–2.0.2.
- **Scenario:** macOS → **How to use:** Launch the app from the local desktop (not SSH), grant Full Disk Access for Safari; "Open Anyway" is needed in Gatekeeper; disable the optional `yara-x` pattern scan if it causes issues.
- **Scenario:** Windows → **How to use:** Admin privileges are not needed for a standard scan; if Defender/SmartScreen blocks it, add an exclusion only after verifying the hash/attestation; no network access occurs during scanning.
- **Scenario:** Phone → **How to use:** On Android, take a collection with AndroidQF (turn off USB debugging afterward), then run `--collect-android`/local scan; on iPhone, capture an encrypted local backup or sysdiagnose; Cellebrite traces only appear in sysdiagnose/full FS.
- **Scenario:** Sharing reports → **How to use:** Send the raw report only to a trusted expert over an encrypted channel; for external sharing, use the `--share-json` summary and still review it first; remember the report contains personal data.
- **Scenario:** Updates → **How to use:** Refresh indicators before scanning via `--update` (uses the network before, not during, the scan); you can disable version checks with `--no-version-check`.

## Alternatives
- **MVT (Mobile Verification Toolkit, Amnesty)** — the reference tool for iPhone/Android forensic IOC scanning; CLI-based, deeper, suited for expert use.
- **AndroidQF** — Android acquisition tool; a prerequisite for the Android side of Zero Breach Toolkit.
- **iMazing Spyware Detector** — commercial, user-friendly option for iPhone; built on MVT.
- **Objective-See tools (KnockKnock, TaskExplorer, BlockBlock)** — macOS persistence and execution inspection; not IOC scanning.
- **Kaspersky KVRT / Malwarebytes / Defender** — general malware; not specialized for commercial spyware traces.
- **iVerify / Lookout** — mobile threat defense; enterprise subscription.
- **Access Now Helpline / Amnesty Security Lab** — human support and forensic triage; first point of contact in any scenario.

## Verdict summary
- ✅ **Use:** You are a journalist/activist/NGO worker; you want a quick check for known traces on Windows/macOS/Linux; you have an AndroidQF/iPhone backup; you need a readable report for a non-technical user; and you will interpret the results alongside expert review.
- ❌ **Skip:** To prove a device is safe; if you expect to catch novel/custom spyware; if full mobile forensics is needed; as a replacement for enterprise EDR/antivirus; if unsigned binaries and AV exclusions are unacceptable; or if using versions 2.0.0–2.0.2.
