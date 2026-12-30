# Zero Breach — Local, read-only scanner for AdFection/Candiru traces

**Repo:** https://github.com/interplains/zero-breach · **Language:** Python · **License:** Apache-2.0 (GitHub license field; additional data/rule licenses are also present in the repo)

## What does it do?
Zero Breach is a local scanner that checks published indicators associated with the AdFection/Candiru spyware campaign against specific local artifacts on a computer. It inspects browser history and caches, select file fingerprints, and supported system records, reporting both the evidentiary strength of findings and areas that could not be checked. Its own README explicitly warns that a clean result does not prove a device is clean and does not replace expert forensic analysis.

**Repository layout.** Of 113 files in the [inspected Git tree](https://github.com/interplains/zero-breach/tree/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00), 12 sit at the root. Leading directories by file count include `scan/` (41), `release-signatures/` (32) and `build/` (7). The most frequent extensions under `scan/` account for 38 `.py`, 2 `.md` and 1 `.cmd` files. 21 source files match test naming patterns, including [scan/tests/test_reach.py](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/scan/tests/test_reach.py) and [scan/tests/test_vivaldi.py](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/scan/tests/test_vivaldi.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/tests.yml](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/.github/workflows/tests.yml) for triggers and runner environments.

## Use cases
- Checking basic campaign-specific traces across Windows, macOS, and Linux
- Inspecting history, cookie metadata, and cache records of supported browsers
- Comparing SHA-256 hashes of candidate files against known samples
- Checking certain campaign-related persistence and DNS records on Windows
- Generating a local report covering both findings and coverage gaps

## Pros
- Default checks run using the Python standard library; requires no admin privileges or installation dependencies
- Read-only by design; the README states it makes no intentional network requests or indicator lookups
- Does not present a clean scan as a guarantee; separately reports areas that could not be inspected
- Provides signatures, SHA-256 checksums, and reproducible build-from-source instructions for the single-file release
- Distinguishes between evidence types—for instance, not treating a saved reference the same as proof of connection

## Cons
- Very narrow scope: only looks for specific AdFection/Candiru indicators and documented traces; not a general-purpose antivirus/EDR
- Traces may be deleted over time, never recorded, or located in unsupported paths; high risk of false negatives
- Optional YARA-X file pattern checking requires separate installation and extra dependencies, and a pattern match alone is not proof of infection
- The README notes that POSIX network mounts can be read via ordinary filesystem calls and that local file checks do not constitute an OS sandbox
- Before running in a sensitive security context, users must verify the source and the downloaded file's signature/hash, and must not treat the scan as a security guarantee

## Repo health
- **Data as of 2026-12-22:** Stars: **1,345** · Forks: **112** · Open issues/PRs: **2** · Last commit: **2026-10-20** · Latest release: **v0.1.8** (2026-10-20) · Last push: 2026-10-20 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit and last push 2026-10-20, latest release v0.1.8 (2026-10-20); development stopped after the first week.

**Development history.** The [30 commits examined on the default branch](https://github.com/interplains/zero-breach/commits/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/) span 2 distinct dates from 2026-10-19 through 2026-10-20. Of these, 12 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-10-20 · 82401e3](https://github.com/interplains/zero-breach/commit/82401e3884f631db7a735f2e6541b6e2d858d1fe) — 3 additions and 3 deletions across 2 files. Files touched — `README.md` and `SECURITY.md`.

- [2026-10-20 · b37d6b0](https://github.com/interplains/zero-breach/commit/b37d6b006f8576e6599b4ff047e4d06487a5b06b) — 39 additions and 0 deletions across 4 files. The largest line changes were in `release-signatures/v0.1.8/SHA256SUMS.txt` and `release-signatures/v0.1.8/archivegenocide-signing-key.asc`.

- [2026-10-20 · 89db75a](https://github.com/interplains/zero-breach/commit/89db75a5f882372b6466de4f28ad9f12e8336d48) — 59 additions and 15 deletions across 6 files. The largest line changes were in `build/build.py` and `build/bundle.py`.

## Best practices
- **Scenario:** Personal device suspected of being targeted by the campaign → **How to use:** Download from the official source, verify the signature and hash, close browsers, and carefully review uncovered areas in the report; seek expert assistance if serious suspicion remains.
- **Scenario:** Quick initial check → **How to use:** Keep in mind that `--quick` skips file fingerprint scanning; review coverage gaps in the output and run a full scan separately if needed.
- **Scenario:** Supporting a forensic investigation → **How to use:** Share the report and evidence paths with an expert without making unnecessary changes on the original device; never rely on the tool's output alone to declare an infection.
- **Scenario:** Optional file pattern check → **How to use:** Install the YARA-X dependency only from an official, hash-verified release; route any pattern matches to manual/expert verification.

**Worked example.** List inspected profiles and inaccessible sources separately. An empty report covers only the inspected scope. Preserve timestamps and tool version for qualified review without sharing private content.

Related source — [COVERAGE-UPGRADE.md](https://github.com/interplains/zero-breach/blob/1c7e9b6df81ea45982ec7d0f4fb607ffbbd55e00/COVERAGE-UPGRADE.md).

## Alternatives
- Access Now Digital Security Helpline or Amnesty International Security Lab — when expert support is needed instead of self-scanning for suspected targeted spyware.
- General-purpose endpoint protection and forensic analysis tools — when broader malware coverage or enterprise incident response is required; no single product should be assumed to substitute for this tool's narrow campaign scope.

## Verdict summary
- ✅ **Use:** As a supplementary, scoped triage check for local traces of a specific campaign, paired with download verification and expert review.
- ❌ **Skip:** To prove a device is clean, detect all spyware, or replace a full forensic investigation on its own.
- ↻ **2026-12-03 check:** "One-off release" is more accurate than "Active": no pushes since October 20 (44 days), stars rose 537 → **1,327**. Verdict (supplementary, scoped triage) remains unchanged.
