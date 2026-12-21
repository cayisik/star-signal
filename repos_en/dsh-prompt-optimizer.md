# dsh-prompt-optimizer — a DSH plugin that puts an "✨ optimize" button on the send bar, diagnoses drafts across five dimensions, and streams the rewrite via SSE

**Repo:** https://github.com/Y1X1n/dsh-prompt-optimizer · **Language:** TypeScript · **License:** MIT

## What does it do?
Adds an "optimize" button next to the input box in the DSH web UI. When clicked, it analyzes the draft using the current model route (goal clarity, context, constraints, structure, output format) and **streams the improved text token by token** into a panel above the input box. You can paste, undo, copy, or rerun the result with a single click. The panel is scoped to that session and closes when the message is sent or the input box is cleared. Installed via `dsh plugin --profile web add @y1x1n/dsh-prompt-optimizer`.

## Use cases
- **Tidying up messy drafts:** Turning a five-word draft like "just fix this" into a structured request.
- **Polishing in context-rich sessions:** Reading prior conversation in a long agent session to infer real intent and refine the phrasing (without forcing a template).
- **Rolling back unwanted direction:** In messages following a "not like this" decision, producing drafts that avoid re-suggesting the rejected direction.
- **Slash commands:** Refining only the body of commands like `/goal …` while preserving the command prefix.
- **Fast mode:** Skipping the diagnostic report and grabbing only the optimized text if you hate waiting on longer inputs.
- **Team setup:** Managing model, language, temperature, and upper limits via its own settings card under `settings → plugins`.

## Pros
- **No extra keys:** Optimization calls use the session's own provider/model; the route is re-read on every click, so switching models mid-session takes effect immediately.
- **True streaming output:** `text-delta` chunks appear in the panel via SSE; stage and elapsed seconds are shown while waiting, followed by duration and a model badge upon completion.
- **Two strategies:** Structural template when there is no context; "extract intent + preserve style" when context exists. Good separation to avoid the known bug of forcing templates on empty sessions.
- **Reversible replacement:** Offers "undo" after pasting; once you start editing the pasted text, the undo button disappears automatically.
- **Edge cases handled:** Canceling with Esc preserves generated output; client-side timeout watchdog; `truncated` state is explicitly flagged; "test connection" button for stuck models.
- **Version honesty:** A table documents what was actually tested on which DSH versions (`0.1.0-rc.7` → `0.2.2-rc.3`), with per-rc diff notes in separate files.
- **MIT + 100 tests:** Five suites covering smoke/prompt/controller/slot-guard/contract; CI runs on Ubuntu and macOS.

## Cons
- **Single-maintainer risk:** 2 contributors, 33 stars, 1 open issue. Because host contracts shift in every rc, keeping up with releases takes continuous effort.
- **Extra cost per click:** Adds an additional LLM call on top of the main conversation; targets 2x tokens on long drafts with a 120s default timeout. Don't enable blindly on price- or latency-sensitive work.
- **Custom protocol = version lockstep:** Client and Host must match versions; after an upgrade, the button may run stale logic until `dsh web` is restarted.
- **Directory install broken on Windows:** `dsh plugin add ./<dir>` mistakes the drive letter for a protocol and creates a broken symlink; must be installed from a tarball.
- **Exposed to model quality:** If the "follow session" default hits a weak model, rewrites turn bland; pinning a strong model in settings is required.
- **Not suited for code drafts:** Built for prose prompts; risks corrupting symbols when "editing" long code blocks.
- **Verification scope:** Passing output tests ran on Windows + real `0.2.2-rc.3`, but everything else relies on the author's own test suite.

## Repo health
- **Live (2026-12-03):** Stars: **35** · Forks: **3** · Open issues/PRs: **1** · Last push: 2026-11-29 · Latest release: **v0.6.7** (2026-11-29)
- Last commit: **November 16, 2026** (`3533a78`) · Stars: **33** · Open issues: **1** · Latest release: **v0.6.5 (November 16, 2026)**, 28 releases
- Founded: August 18, 2026 · ~4.9 MB · 2 contributors · MIT · DSH `>=0.1.0-rc.7 <0.3.0-0` (tested on the `0.2.2-rc.3` line)
- Assessment: **active but small** — delivers updates within days of each DSH rc, with no community or backup maintainer

## Best practices
- **Scenario:** Initial setup → **How to use:** `dsh plugin --profile web add @y1x1n/dsh-prompt-optimizer`, then restart `dsh web`. If it doesn't show up, verify the version with `dsh plugin --profile web list`; click "test connection" first in Settings → Plugins → "提示词优化".
- **Scenario:** Quality → **How to use:** Pin a strong model instead of "follow session" and leave mode on "fast"; switch to "full" only when you need a diagnostic report. Raise the output limit for long drafts or you'll hit a truncation warning.
- **Scenario:** Agent sessions → **How to use:** Leave context enabled (≤8 messages / 1600 characters) so prior decisions carry over; turn it off if the topic changed, otherwise old intent bleeds into the new message.
- **Scenario:** Windows → **How to use:** Install from the release `y1x1n-dsh-prompt-optimizer-<version>.tgz` file rather than a directory: `dsh plugin --profile web add ./<file>.tgz`.
- **Scenario:** DSH upgrades → **How to use:** Check the `engines.dsh` range and the README compatibility table first; upgrade the plugin alongside rc jumps rather than expecting to test them separately.

## Alternatives
- **Hand-written / supervisor prompts** — For one-off tasks a plugin is unnecessary; writing your own rules in `CLAUDE.md`/`AGENTS.md` is enough.
- **Archive's humanizer** — Narrower in scope if you only want to "humanize" phrasing.
- **Optimizing prompts in the main model** — Sending a normal message like "improve this text"; cheaper than the button flow, though without the undo/paste workflow.
- **promptfoo / your own eval set** — If your real goal is "measuring prompt quality," build an eval pipeline instead of one-off rewrites.

## Verdict summary
- ✅ **Use it if:** You are a daily DSH user who wants to quickly tighten messy prompts and see where details are missing, without complex setup.
- ❌ **Skip it if:** You plan to optimize every message in cost- or latency-sensitive batch workflows; are forced to install from a directory on Windows; want it to touch code blocks; or cannot pin your DSH version.
