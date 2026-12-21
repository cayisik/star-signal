# Aegis — method pack that gives coding agents architectural awareness and evidence-based "done" discipline

**Repo:** https://github.com/GanyuanRan/Aegis · **Language:** Python · **License:** MIT

## What does it do?
Aegis is not a runtime firewall or code scanner; it is a "method pack" that disciplines how a coding agent works. Before editing code, it makes the agent read the project's real baseline (owners, contracts, boundaries), produce fresh verification evidence before claiming "done," and track deprecated paths with retirement triggers. The repo includes 23 separate `skills/*/SKILL.md` files, `scripts/aegis-doctor.py` for installation verification, an optional `docs/aegis/` workspace, and a thin Cordis bundle for DSH.

## Use cases
- Preventing scope creep, "ghost code" accumulation, and half-finished migrations during long, multi-step refactors
- Reporting "completed" claims in team projects alongside test/verification evidence and remaining risk
- Carrying the same discipline across different hosts such as Codex, Claude Code, OpenCode, and DeepSeek Harness
- Running independent pre-merge diff reviews, first-principles reviews, or decision interviews (`Grill me ...`)
- Enabling TDD only for risky work (off by default; enabled via `TDD Route: strict`)
- Preserving the project glossary and domain language through `CONTEXT.md` / `CONTEXT-MAP.md`

## Pros
- **Measured claim:** Across 20 cases and 120 valid runs, the contract pass rate rose from 61.67% → 93.33% and unsafe outcomes dropped from 13.33% → 0%; the 95% confidence interval is +15 to +50 percentage points. However, this measurement is from Aegis 2.7.6 and is an arm-blinded technical evaluation rather than an independent human review.
- **Concrete skill set:** Dedicated tasks such as `using-aegis` routing, `goal-framing`, `systematic-debugging`, `writing-plans`, `verification-before-completion`, `recording-architecture-decisions`, and `anti-entropy-governance`; claims a fast-path for simple tasks.
- **Multi-host distribution:** The same `skills/` tree targets hosts like Codex, Claude Code, OpenCode, Kimi, and DSH; on DSH, skill discovery is left to the host while the package only adds the `aegis-method-pack` Cordis line.
- **Auditable workspace:** For medium/high complexity, stores intent, checkpoints, evidence, drift, and ADR traces under `docs/aegis/`; `aegis.schema.v0`, keeping at most 5 checkpoints / 5 attempt history.
- **Maintenance discipline:** 100+ releases, 378 files under `tests/`, boundary/OpenCode/Codex/bundle checks in GitHub Actions; tests fail if a `SKILL.md` file reaches 20 KB.
- **Enterprise-friendly license:** MIT; the doctor script uses only the Python standard library.

## Cons
- **Not enforceable:** The README explicitly states it is "not an authoritative GateDecision"; there is no hard pre-tool guard. If the agent skips a skill, nothing blocks it—false-negative risk depends entirely on the host's skill matching.
- **False-positive / ceremony risk:** Host skill matching is host-controlled; plan/evidence steps can trigger even on a simple fix. The 20 KB skill cap is a hard limit for anyone writing custom skills.
- **No fresh evidence on DSH:** The host matrix states for DSH "structural install exists, no release-level fresh smoke." Open issue #102 opens a blank step after compaction on DSH 0.2.1-rc.2 and buries the agent response (observed in 2.13.1 and 2.14.1).
- **Release cadence:** Around 100 releases in roughly 6 months with eight package versions synced together; high risk of behavior changes on every update.
- **Installation friction:** No official npm channel; requires `git+https://...` and `pnpm`. The `aegis-method-pack` package on npm belongs to a third party and is unofficial; it is not expected to appear in the DSH marketplace listing.
- **Single-developer heavy:** 294 commits belong to the lead developer and 21 to the second contributor; low bus factor. On the Claude Code side, the SessionStart hook runs bash (the Windows launcher was hardened in v2.15.0).

## Repo health
- **Live (2026-12-03):** Stars: **1,461** · Forks: **84** · Open issues/PRs: **2** · Last push: 2026-12-02 · Latest release: **v2.16.1** (2026-12-02)
- Last commit: **November 4, 2026** · Stars: **1,417** · Open issues: **1** · Latest release: **v2.15.0** (November 4, 2026, 100+ releases)
- Assessment: **active** — release and last commit on the same day; 80 forks, 5 contributors, a single open issue, and CI workflows. However, fresh release-level host testing on DSH is still missing.

## Best practices
- **Scenario:** Installing on DSH → **How to use:** Pin the version with `dsh plugin --profile web add "git+https://github.com/GanyuanRan/Aegis.git#v2.15.0"`; then run `python scripts/aegis-doctor.py --write-config --json` at the package root and do not consider setup complete until you see `"ok": true`, `"workspaceSupport": "available"`, and `"configStatus": "configured"`. Do not run doctor inside the target project directory.
- **Scenario:** Reducing noise → **How to use:** Change the default `auto` activation via `python scripts/aegis-doctor.py activation-mode explicit` and restart the host; request TDD only with `TDD Route: strict` or `strict TDD`.
- **Scenario:** Clarifying scope → **How to use:** Start work with an `Aegis goal: ...` frame; for major decisions run a single-question decision interview with `Grill me ...`; request `aegis:first-principles-review` before merging.
- **Scenario:** Updating → **How to use:** `aegis:update` only updates the registered host; `--all` is required for all hosts. Re-run doctor after updating; on DSH, verify that post-compaction routing arrives.
- **Scenario:** Writing your own skill → **How to use:** Follow `aegis:writing-skills`, keep the file under 18 KB (tests fail at 20 KB), and verify with `bash tests/e2e/run-all.sh --full --host-profile fast`.

## Alternatives
- **Superpowers** — the more general skill pack Aegis derives from; lacks the architecture/evidence layer and `docs/aegis/` workspace.
- **DSH's built-in skill system + AGENTS.md** — lightweight project rules with no installation or extra packages; leaves discipline up to the agent's initiative.
- **Spec Kit / spec-driven development** — spec-first workflow for greenfield projects; does not read the existing codebase baseline as deeply as Aegis.
- **CI, lint, and tests** — real enforcement and an objective gate; does not replace Aegis, but complements it.
- **Autoloom** — for trying Aegis methods in a desktop client; Windows x64 alpha and closed source.

## Verdict summary
- ✅ **Use:** For long/risky changes, in a multi-host team, or when you want to tie "done" claims to evidence—provided you can pin the version and verify with doctor.
- ❌ **Skip:** If you expect security/compliance guarantees, mandatory pre-tool enforcement, or zero token overhead—or if you need fresh host-level evidence on DSH's latest rc track.
