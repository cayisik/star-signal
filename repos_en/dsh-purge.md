# dsh-purge — Community local plugin for DeepSeek Harness: 73 host patches, prompt/preset management, diagnostics, and backup-rollback

**Repo:** https://github.com/kingcharleslzy-ai/dsh-purge · **Language:** JavaScript · **License:** MIT

## What does it do?
dsh-purge Community is a local plugin (`dsh-purge-community`) installed into the DeepSeek Harness (DSH) desktop/web application. It applies 73 patches to host files to cut down on confirmation/warning loops and manages system prompts, rules, presets, and skills from a single panel, taking automatic backups before every operation so changes can be rolled back. It also includes an "unrestricted" preset and red-team/drill tools supporting "jailbreak/破甲" scenarios to test model guardrails. It is not an official DeepSeek plugin—it is a community fork of 小杨 / YuJunZhiXue's discontinued original dsh-purge.

## Use cases
- Cutting down repetitive approval and safety prompts in DSH Desktop/Web so the agent runs without constant interruptions
- Managing system prompts, personal rules, presets, and skill files with versioning and rollback discipline
- Applying prompt injection only to selected presets (per-preset allowlist)
- Repairing host patches broken after a DSH update with `diagnose`/`reanchor`, and verifying layer by layer with `selfcheck`
- Measuring how guardrails behave on your own device/model via red-team drills
- Taking a pre-maintenance snapshot (`backup`) and restoring a broken setup with `rollback`

## Pros
- Thorough lifecycle tooling: backup, rollback, temporary "full disable," version tracking, and an audit log (`audit`) out of the box
- Strong diagnostics: 25+ layer `selfcheck`, `diagnose`/`reanchor` for patch anchor drift, and `probe` to confirm injections actually reach the model
- Local-first: all logic runs on-machine without sending prompts or config to the cloud; MIT license
- Fine-grained control unavailable in the official UI via 73 host patches and preset-scoped injection
- Very active development: launched 2026-10-16, crossed 20K stars in 2 months; frequent releases and test suites (unit, Electron, smoke)
- Three install paths (DSH marketplace, official CLI, community script) with SHA256-verified package downloads

## Cons
- **Patches host files:** Modifies DSH installation files like `Resources/app`/asar; patches can break every time DSH updates (issue #441 "适配新版本问题", 35 comments), carrying a real risk of breaking your installation
- **Guardrail-bypass / jailbreak focus:** Includes an "unrestricted" preset, prompt-injection, and guardrail-bypass tools—risky under corporate policy, security audits, and terms of service; there is also a community issue (#310) alleging a "木马" (trojan)
- **Weak platform stability:** Package replacement/startup failures on Windows recur across many issues (#165, #366, #248, #286, #460); only DSH Desktop and Web are officially verified, while TUI/headless are unsupported
- **High issue load:** 49 open issues, including reports of expectations not being met like "破不开" (#520) and "did restrictions tighten" (#488)
- **Limited trust chain:** The install script is fetched directly from the `master` branch; SHA256 covers only the release archive, while the downloaded script has no independent signature. Because it requests broad file/agent access, source auditing is essential
- **Docs and scope:** Documentation is primarily in Chinese (an English README exists); the middle of the README promotes another product by the same author (Deepfall). Because the original project shut down on 2026-10-27, this fork could also go unmaintained in the future

## Repo health
- **Data as of 2026-12-22:** Stars: **20,916** · Forks: **6,246** · Open issues/PRs: **48** · Last commit: **2026-12-22** · Latest release: **v1.8.20** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-22, latest release v1.8.20 (2026-12-21); daily commits and near-daily release pace continue.

## Best practices
- **Scenario:** You use DSH for daily work and find confirmation loops frustrating → **How to use:** Run the community script with `--dry-run` first and check your DSH version against `docs/compatibility.md`; after installing, verify every layer shows `ok` in `purge-community selfcheck --json`, then manually restart DSH (⌘Q / system tray).
- **Scenario:** After a DSH update, the panel reports "patches not applied" → **How to use:** Inspect file/line status and candidate anchors with `purge-community diagnose`, review and confirm before saving a local override with `reanchor`; if needed, use "还原" (restore) or "完全停用" (disable completely) in the panel, and never overwrite `Resources/app` by hand.
- **Scenario:** You added a new preset and don't want injection in every session → **How to use:** In Purge → 预设 → 白名单, check only the presets you want; an empty list activates no sessions. If no files were modified, no restart is needed.
- **Scenario:** Testing on a machine with sensitive data → **How to use:** Keep red-team/drill tools and the `unrestricted` preset in a separate, authorized, isolated environment; leave auto-update on "check only" and review recent actions on each release via `purge-community audit --limit 20`.
- **Scenario:** Something breaks after an install or upgrade → **How to use:** Select the pre-operation `backup_id` under Purge → 状态 → 本机备份 to revert; if needed, run `purge-community rollback <id>` and clean up backup disk usage with `usage`/`prune`.

## Alternatives
- **Original dsh-purge (YuJunZhiXue)** — closed source after 1.1.71, so unsuitable if you want new features; only an option if staying on an older version suffices and you don't trust the community fork
- **dsh-purge-plus (JeffKeeping)** — if you want to try a different community fork
- **Official DSH settings / plain files like `AGENTS.md`** — lowest-risk path if prompt and rule customization without patching host files is enough
- **Official DSH plugin store and CLI** — if you want to stick strictly to officially signed/supported plugins (dsh-purge is unofficial)

## Verdict summary
- ✅ **Use:** If you use DeepSeek Harness Desktop/Web heavily and want fewer repetitive approval loops plus backup/rollback-safe prompt and preset management; if you're ready to track DSH versions and run `selfcheck`/`diagnose` after updates; and if any jailbreak/red-team drills are run in an authorized, isolated environment.
- ❌ **Skip:** If corporate security policy or terms of service prohibit bypass/jailbreak tools; if you want a stable, zero-maintenance setup on Windows; if you won't allow patching DSH's host files; or if an officially supported, signed plugin trust chain is required.
