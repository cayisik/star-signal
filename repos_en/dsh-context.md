# dsh-context — Plugin for visualizing and managing the context window of DSH sessions

**Repo:** https://github.com/bowenliang123/dsh-context · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
A plugin that shows what fills the model's context window in DeepSeek Harness (DSH) sessions. It breaks down system prompts, tool definitions, user messages, injected context, skill injections, tool calls, reasoning, and responses by token count, reading numbers from the exact same projection (`contextPressure` / `contextBreakdown`) as the official context ring in the chat box. On top of that, it adds a cross-session usage/cost dashboard, a `/context` command, and a dedicated "Fleet" tab for multi-agent teams.

## Use cases
- **Diagnosing context bloat:** Seeing step by step which category (e.g., MCP tool schemas or skill contents) is filling up the window in a long session.
- **Cost and cache analysis:** Reading 7/30-day token counts, estimated cost, cache hit rate, and TTFT distribution directly from session cards.
- **Multi-agent workflows:** Tracking the live context, task board, and messaging logs of the main agent, parent, and subagents in the Fleet tab.
- **Auditing:** Keeping a record of which files were read/written, which shell commands ran, and how they ended.
- **Organization standards:** Injecting shared role/behavior instructions into all sessions (including subagents) via System Prompt Prefix/Suffix in the Preferences card.

## Pros
- **Consistent with official numbers:** Fill level and composition come from DSH's own token projection, so the panel percentage never disagrees with the chat ring.
- **Five entry points:** Context Insights page, Context tab, right-sidebar panel, `/context` command, and Preferences card—different views over the same data.
- **Deep breakdown:** In the Context Browser, each tool schema is tagged by `tool-*`, `dsh-*`, `mcp:<server>`, or registered plugin ID, and responses can be filtered by Thinking/Tools/Answer.
- **Scalable design:** Summary projections stay compact in cache while heavy details are reconstructed on demand from persistent logs, guarded by upper caps (1500 steps, 300 turns, 400 events, etc.).
- **Active, disciplined maintenance:** 100+ releases, 11 contributors, zero open issues; release notes and `docs/compatibility.md` include real version verification.
- **Apache-2.0 and i18n:** English + Simplified Chinese UI, under a commercially friendly license.

## Cons
- **Version lock-in:** Only DSH `0.2.0-rc.2+`, `0.2.1-rc.2+`, and `0.2.2-rc.1+` (V4 log format) are supported; the `0.1.7` line has been dropped. Because it relies on DSH's internal projection schemas, core updates carry a high breakage risk.
- **Broad data access:** Reads and displays session logs, file paths, shell commands, tool outputs, and message bodies in the UI. The README reports no network egress—data is read from local session logs and the projection cache—but sensitive content (customer data, internal paths, command output) becomes visible during screen sharing or recording.
- **Persistent system prompt injection:** Prefix/Suffix is prepended/appended to every request across all agents; misconfiguration continuously inflates token cost and alters behavior across all sessions.
- **Estimates ≠ billing:** Category breakdowns rely on DSH's fixed-density heuristics; costs are derived from the models.dev price list with a 2x peak-hour multiplier for DeepSeek. Actual billed amounts should be verified separately.
- **Rapid release pace:** Reaching 0.82.0 in roughly three months means regression risk on every update; rollback and compatibility tracking fall on the user.
- **Single-author heavy:** Nearly all of the 1,289 commits belong to one developer, creating a high bus-factor dependency.

## Repo health
- **Live (2026-12-03):** Stars: **5,626** · Forks: **262** · Open issues/PRs: **0** · Last push: 2026-12-02 · Latest release: **v0.90.1** (2026-12-02)
- Last commit: **November 5, 2026** · Stars: **4,198** · Open issues: **0** · Latest release: **v0.82.0** (November 5, 2026, 100+ releases)
- Assessment: **active** — release and commit on the same day; 179 forks, 11 contributors, zero open issues/PRs, with well-kept release notes and compatibility docs.

## Best practices
- **Scenario:** Why did context fill up? → **How to use:** Open the Context tab → Context Trend, select `Step` + `Delta`, locate vertical drops from their compaction markers, then sort the Tools category by size in Context Browser and disable unused `mcp:` schemas.
- **Scenario:** Cutting costs → **How to use:** Select a 30-day window on the Context Insights page, filter for sessions with low cache hit rates and high token usage, and inspect the reasoning/tool-call share in Token Stats.
- **Scenario:** Multi-agent team → **How to use:** Select a subagent from Agent Network in the Fleet tab to scope the task board and Communications log to that agent; verify completed work cost in the Agent Network cell of Context Stats.
- **Scenario:** Organization prompt standard → **How to use:** Fill in Preferences → System Prompt Prefix/Suffix, test one turn in a single session to measure token overhead before rolling out profile-wide; clearing the fields disables it.
- **Scenario:** DSH upgrade → **How to use:** Run `dsh plugin --profile web update dsh-context@latest`, compare `docs/compatibility.md` and `dsh.compatibility.dshReleases` in `package.json` against the target DSH version, and pin DSH if they do not match.

## Alternatives
- **DSH's built-in context ring and session stats** — If "how much room is left" is all you need, an extra plugin and broader data access are unnecessary.
- **dsh-TUI** — If a live context bar, TPS, and session cost in the terminal suffice, no browser panel is needed.
- **dsh-milestone / dsh-meow-cachebilling** — Narrower plugins focused on duration/TTFT or billing; verify their scope before installing.
- **External observability (OpenTelemetry, provider dashboards)** — If you need org-wide, out-of-session cost accounting.

## Verdict summary
- ✅ **Use it if:** You need context/cost diagnostics, tool schema auditing, and a team-wide system prompt standard in long or multi-agent DSH sessions, and you are on DSH `0.2.x` and able to pin versions.
- ❌ **Skip it if:** You are on DSH `0.1.7` or an unsupported version; you work in shared/remote sessions where session logs shouldn't be shown on screen; a simple live fill indicator is enough.
