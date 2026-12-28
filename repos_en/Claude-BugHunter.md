# Claude-BugHunter — a ready-made knowledge bundle for Claude Code: an authorized bug-bounty / external red-team hunter with 88 security skills, 17 commands and 681 disclosed-report patterns

**Repo:** https://github.com/elementalsouls/Claude-BugHunter · **Language:** Python · **License:** MIT (code) + CC BY 4.0 (skill/documentation content)

## What does it do?
A ready-made "agent skills" bundle for Claude Code (and OpenCode, Codex CLI, Hermes Agent, AntiGravity, which read the open `SKILL.md` format). With 88 skills, 17 slash commands and patterns distilled from 681 HackerOne reports, it steers the model into web application hunting, enterprise external surface (M365/Entra, Okta, VPN, vCenter, SharePoint) and reporting discipline; describe a topic and the relevant skill loads automatically. It is not a scanner: it is a methodology layer providing recon, a validation gate (7 questions), scope enforcement and evidence hygiene; it also ships a `cbh` CLI, a `hunt` scaffold generator, HackerOne MCP and Burp MCP integration.

## Use cases
- Structured bug-bounty hunting across web app / API / GraphQL / OAuth / JWT / SSRF / IDOR classes
- Enterprise identity and perimeter chains (M365, Okta, SSL-VPN, vCenter, SharePoint) in authorized external red-team work
- OWASP-focused security review of your own application plus report generation with evidence hygiene
- Pulling HackerOne/Bugcrowd/Intigriti program scope into `scope.md` with `cbh scope import` and working without stepping out of scope
- Standardizing engagement folders, finding records and triage flow with `hunt` / `cbh`
- Using the same security knowledge in other agents such as Codex/OpenCode (`install.sh --all`)

## Pros
- Mature and surprisingly broad: 59 web hunting + 10 enterprise platform + 7 reporting + 5 recon + 7 methodology skills; 681 disclosed-report patterns (633 individually cited)
- Simple install: `/plugin marketplace add elementalsouls/Claude-BugHunter` or `pipx install claude-bughunter`; `cbh` needs Python ≥3.9 with zero mandatory dependencies
- Security and discipline taken seriously: fail-closed scope gate, 7-question validation gate, evidence redaction, `leak-guard`/`skill-lint`/`runtime-tests`/`eval-harness` CI workflows; v2.1.1 carries four GHSA fixes
- Multi-agent compatibility: one command installs to Claude Code plus OpenCode, Codex CLI, Hermes Agent and AntiGravity
- Strong community momentum: 40.5K stars and 3.5K forks in 7.5 months; 367 PRs and 88 issues opened, author is active
- Clear, user-friendly licensing: code MIT, content CC BY 4.0; it does not redistribute upstream skills, it installs them from source

## Cons
- Not a scanner: the model runs every command and request; context bloat, token cost and false-positive risk stay with the user. 88 skills + 17 commands + `cbh` + MCPs can overwhelm a newcomer, with a risk of unnecessary context consumption
- Model safeguards create friction: Anthropic may block exploit/security research requests by default, and on Opus 5 some cyber requests may fall back to Opus 4.8. Cyber Verification Program enrollment is recommended for authorized work (flagged explicitly in the README)
- Narrow scope by design: internal Active Directory attacks, C2, persistence/lateral movement, AV/EDR evasion, iOS/hardware/RF/ICS and binary/kernel exploitation are deliberately out
- `/hunt` and the 17 slash commands work only in Claude Code; other agents get only the knowledge layer
- Fast growth creates maintenance debt: 10 open issues + 16 open PRs; recently seen problems include contradictory rules in `triage-validation` (e.g. #468, #469), the 87/88 skill count mismatch, and the v2.1.0 tag lacking the GHSA fixes (#442)
- Content quality and freshness depend heavily on the author's CVE refresh pace; there is no audit report from a formal, independent body (verification is lab and in-project eval)

## Repo health
- **Data as of 2026-12-23:** Stars: **40,463** · Forks: **3,517** · Open issues/PRs: **26** (10 issues + 16 PRs; 88 issues and 367 PRs total) · Last commit: **2026-12-23** · Latest release: **v2.1.1** (2026-12-15) · Last push: 2026-12-23 · Archived: no
- Assessment (2026-12-23): **active** — last commit/push 2026-12-23; multiple meaningful changes per day (`hunt-crypto` on 20 Dec), fast release and GHSA response; open PR flow is lively. Still, it looks run by a small core team for 40k stars, and real bug reports are piling up in the issue queue.

## Best practices
- **Scenario:** A beginner bug-bounty hunter or someone who wants a repeatable workflow → **How to use:** Install as a plugin first (`/plugin marketplace add elementalsouls/Claude-BugHunter`), pull the target scope into `scope.md` with `cbh scope import`, then start `/hunt` by saying "I'll test acme.com, do not step out of scope".
- **Scenario:** Enterprise external red-team engagement → **How to use:** Rely on `redteam-mindset`, `m365-entra-attack`, `enterprise-vpn-attack`, `cloud-iam-deep`; watch SOC intervention with `mid-engagement-ir-detection` and deliver with `redteam-report-template`. Run the internal AD phase with separate tools like Impacket/BloodHound.
- **Scenario:** Reducing noise and killing false positives → **How to use:** Force every finding through the `triage-validation` 7-question gate and `bugcrowd-reporting` VRT rating before submitting; redact evidence per `evidence-hygiene`. Read release notes before trusting contradictory rule items like #468/#469 in the README.
- **Scenario:** Using an agent other than Claude → **How to use:** Copy skills into the Codex/OpenCode/Hermes/AntiGravity directories with `bash scripts/install.sh --all --burp-mcp`; describe the task in plain language instead of waiting for slash commands. Enable Burp MCP only in an authorized lab.
- **Scenario:** Custom hygiene and reproducibility → **How to use:** Install `cbh` separately via `pipx`; write new skills under `skills/` following the `SKILL.md` standard and contribute by running the repo's `eval/` and `engine/test_*.py` suites.
- **Scenario:** Corporate policy compliance → **How to use:** Keep the authorization document (engagement letter / program scope) handy before starting, apply to Anthropic's Cyber Verification Program, and share the prohibitions in `SECURITY.md` with the team.

## Alternatives
- **PentestGPT** — if you want reasoning, session-memory long exam/pentest automation and don't need a ready 88-skill library
- **HackingBuddyGPT** — if you want more research-oriented automated privilege-escalation experiments in your own environment (without being tied to Claude Code)
- **nuclei / Burp Suite Pro (scanners)** — if deterministic signature-based scanning and repeatable CI scanning are enough and you don't want to depend on model output
- **Plain Claude Code + your own `SKILL.md` files** — if you want to build your own method in 1-2 specialty areas without carrying the weight and token load of the 40k-star bundle
- **Official Anthropic cybersecurity tools / CVP guidance** — if corporate compliance and auditability come first and you prefer official sources over a community bundle

## Verdict summary
- ✅ **Use:** You do authorized bug bounty or external red-team work; you use Claude Code (or Codex/OpenCode) and don't want to build an 88-skill methodology and reporting discipline from scratch; you can bear the token cost and scope responsibility; MIT/CC BY licensing works for you.
- ❌ **Skip:** Your internal red-team work requires internal Active Directory, C2, persistence or AV/EDR evasion; you only want a scanning/automation tool; you don't want to deal with Anthropic model safeguards; you expect a strictly audited, SLA-backed, official security product; you can't keep up with maintaining 88 skills and a fast-moving knowledge base.
