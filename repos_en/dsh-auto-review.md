# dsh-auto-review — Plugin that decides DSH approval requests with a second model

**Repo:** https://github.com/PerryLink/dsh-auto-review · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
In DSH, any tool call that crosses the sandbox boundary normally falls through to human approval. This plugin hooks into the `approval/request` answerer chain; for tools assigned to the `ai` policy, it runs a one-shot, read-only "reviewer" subagent and returns a decision structured as `{decision, reason, riskLevel}`. If it returns "allow", the command proceeds without human clicking; if "deny", the reason is injected into the rejected tool result; on error, timeout, or schema mismatch, the default `fallbackPolicy: rejected` kicks in (fail-closed). In short, it is not a code review tool, but an approval gate answerer.

## Use cases
- Advancing routine `bash`/`write` calls in unattended runs without waiting for human approval.
- Enforcing hard bans with `riskRules` regexes: setting patterns like `git push --force` and `rm -rf` to `never` so the model never even sees them.
- Auditing approval traffic: `/auto-review status`, the "AI Review" tab in the Web panel, and `autoReview/*` events.
- Running the 150M `Phocinae-Largha-150M-v1` model on loopback via `reviewerBackend: phocinae` for local decisions that require no API key.
- Running YAML-based agent regression tests with the bundled `dsh-eval`.
- Exposing a deterministic `review_action` tool over MCP to clients like Claude/Codex (no model; rules + cache).

## Pros
- Hooks into the official answerer seam; hands unclaimed requests off to the human chain via `next()`, so it does not eliminate human approval completely.
- The fail-closed default and circuit breaker (3 consecutive denials or 6 out of 10 decisions) prevent a "silently allow everything" scenario.
- The reviewer is genuinely read-only: a `read`/`glob`/`grep` allow-list and `maxDepth` limit; no writes, command execution, or spawning subagents.
- Decisions are traceable: the `approval/asked → autoReview/verdict → approval/decided` triplet is reconstructed from the session log; an invariant companion checks marker-event consistency.
- 47 releases, 5 contributors, 30 spec files, and CI—a mature engineering surface for a plugin of this age.
- Apache-2.0 (including a patent clause) makes enterprise review easier.

## Cons
- **Misleading name:** It does not review PRs or commits—it only answers approval requests. Its effect is indirect: because `bash: ai` is enabled, `git commit`/`git push` can go through without human clicking; `edit` stays on the human chain by design.
- **Code and context leave the machine:** The reviewer sees tool arguments (redacted by key name, "best effort"), the request rationale, a 4,000-character transcript of the last two turns, and files read via `read`/`glob`/`grep`. If `reviewerModel` is pointed to another provider, this content goes to that provider; redaction cannot catch a bare secret without a key name.
- **False denials are costly:** A 60-second timeout and fail-closed behavior can stall work on slow models. Open issue #83 illustrates this: arguments are lost in PTC-folded tool calls, and in 0.15.0 every `ai` escalation in such sessions gets denied.
- Model verdicts are "advisory", not a security kernel; `never`/`human` policies remain essential for irreversible operations.
- The manifest declares `network:egress` and `sessions:read` in the latest commit, whereas the README states "no direct network requests"; even though model calls go through the harness, this discrepancy should be audited.
- One package bundles the approval answerer + `dsh-eval` + MCP server + Web panel. It is tied to the DSH `0.2.1-rc` line, and because `ignorable` markers cannot be written on rc hosts, the audit trail falls back to an in-memory mirror.

## Repo health
- **Live (2026-12-03):** Stars: **256** · Forks: **10** · Open issues/PRs: **4** · Last push: 2026-12-01 · Latest release: **v0.15.5** (2026-11-23)
- Last commit: **November 4, 2026** · Stars: **247** · Open issues: **1** · Latest release: **v0.15.0 (October 28, 2026)**, 47 total
- Assessment: **active** — nearly weekly release cadence, last commit was a day prior; the single open issue is a known regression in the latest release.

## Best practices
- **Scenario:** Initial setup → **How to use:** `dsh plugin --profile web add dsh-auto-review`, then verify the entry with `dsh --profile web --dump-config | grep -A4 'id: auto-review'`; do not set `edit` to `ai`.
- **Scenario:** Hard bans → **How to use:** Add `{pattern: 'git\\s+push\\s+--force', policy: never, field: arguments}` under `riskRules` in the profile's `cordis.patch.yml`; `never` rejects before the human chain and cannot be overridden.
- **Scenario:** Privacy → **How to use:** Keep `reviewerModel` on the same provider or switch to a local model with `reviewerBackend: phocinae` + `phocinae.endpoint: http://127.0.0.1:8155/v1/systemone`; leave `allowRemoteEndpoint` off.
- **Scenario:** Noisy denials → **How to use:** Inspect recent decisions with `/auto-review status`; if you keep seeing `fallback(timeout)`, lower `reviewerTimeoutMs` to 30,000 and set `fallbackPolicy: delegate`.
- **Scenario:** Auditing → **How to use:** Monitor the `autoReview` projection in the Web panel; check whether `autoReview/verdict` events are being written to the session log, and if not, review host version compatibility.

## Alternatives
- **Built-in DSH approval flow** — If you simply don't want to click every command, keeping the tool on `human` with a tight allow-list is enough.
- **dsh-permission-rules** — If you want rule-based, model-free allow/deny decisions (a separate plugin by the same author).
- **Andy8647/dsh-auto-approval** — A two-state classifier on `tools/pre-execute`; simpler, but does not pass denial reasons back to the agent.
- **Human approval (no plugin)** — The safest path for irreversible production tasks.

## Verdict summary
- ✅ **Use it if:** You want to speed up routine commands in long, unattended runs while keeping a fail-closed safety net; decisions need to be auditable from the session log; you are aiming for zero API cost with a local model.
- ❌ **Skip it if:** You expect it to "automatically review PRs"; you work in confidential repos where letting codebase context leave is unacceptable (redaction is not guaranteed); you want to take humans completely out of the loop for irreversible operations.
