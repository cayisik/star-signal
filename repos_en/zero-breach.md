# Zero Breach — Local, read-only scanner for AdFection/Candiru traces

**Repo:** https://github.com/interplains/zero-breach · **Language:** Python · **License:** Apache-2.0 (GitHub license field; additional data/rule licenses are also present in the repo)

## What does it do?
Zero Breach is a local scanner that checks published indicators associated with the AdFection/Candiru spyware campaign against specific local artifacts on a computer. It inspects browser history and caches, select file fingerprints, and supported system records, reporting both the evidentiary strength of findings and areas that could not be checked. Its own README explicitly warns that a clean result does not prove a device is clean and does not replace expert forensic analysis.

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
- **Live (2026-12-03):** Stars: **1,327** · Forks: **112** · Open issues/PRs: **1** · Last push: 2026-10-20 · Latest release: **v0.1.8** (2026-10-20)
- Last commit: October 20, 2026 · Stars: 537 · Open issues: 0 · Latest release: v0.1.8 (October 20, 2026)
- Assessment: **Active, early-stage** — the repo was created on October 18, 2026 and shipped releases quickly. Real-world field reliability and long-term maintenance history are still limited. Data taken from the GitHub API snapshot on October 23, 2026.

## Best practices
- **Scenario:** Personal device suspected of being targeted by the campaign → **How to use:** Download from the official source, verify the signature and hash, close browsers, and carefully review uncovered areas in the report; seek expert assistance if serious suspicion remains.
- **Scenario:** Quick initial check → **How to use:** Keep in mind that `--quick` skips file fingerprint scanning; review coverage gaps in the output and run a full scan separately if needed.
- **Scenario:** Supporting a forensic investigation → **How to use:** Share the report and evidence paths with an expert without making unnecessary changes on the original device; never rely on the tool's output alone to declare an infection.
- **Scenario:** Optional file pattern check → **How to use:** Install the YARA-X dependency only from an official, hash-verified release; route any pattern matches to manual/expert verification.

## Alternatives
- Access Now Digital Security Helpline or Amnesty International Security Lab — when expert support is needed instead of self-scanning for suspected targeted spyware.
- General-purpose endpoint protection and forensic analysis tools — when broader malware coverage or enterprise incident response is required; no single product should be assumed to substitute for this tool's narrow campaign scope.

## Verdict summary
- ✅ **Use:** As a supplementary, scoped triage check for local traces of a specific campaign, paired with download verification and expert review.
- ❌ **Skip:** To prove a device is clean, detect all spyware, or replace a full forensic investigation on its own.
- ↻ **2026-12-03 check:** "One-off release" is more accurate than "Active": no pushes since October 20 (44 days), stars rose 537 → **1,327**. Verdict (supplementary, scoped triage) remains unchanged.
