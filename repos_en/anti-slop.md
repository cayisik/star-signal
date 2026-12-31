# anti-slop — Rulebook that filters generic "AI-smelling" UI, copy, and code from AI coding agents

**Repo:** https://github.com/miqdadbadjuber/anti-slop · **Language:** Python · **License:** MIT

## What does it do?
anti-slop is not a style guide, it's a filter: as an AI agent builds or edits UIs, web pages, user-facing copy, or code comments, the rules it reads strip out "slop" (generic AI output) patterns—purple gradients, fabricated stats, gratuitous emojis, "NEXT-GEN" badges, fake terminal windows, filler comments. The core file packs 40 rules across three tiers, a "Liveliness Toolkit," and a mandatory pre-delivery PASS/FAIL report (Delivery Gate); seven separate skills (ui, copywriting, human, layoutmobile, code, pixel + core) load on demand. Because it enforces no colors, fonts, or layouts, it expects direction from you: `DESIGN.md` is required for shippable UIs, otherwise output remains tagged as an "undirected draft."

## Use cases
- Keeping "AI slop" patterns suppressed every session across 17+ agents such as Claude Code, Codex, Cursor, Antigravity, Cline, Kimi Code, Pi, OpenCode, and DeepSeek Harness (`npx antislop-ai` or `npx skills add miqdadbadjuber/anti-slop`)
- Auditing an existing page/PR after the fact: "After" mode yields a numbered findings list and a post-approval fix report (`--mode after`; `during` guides during construction)
- Cutting hype and fabricated figures from marketing copy, headlines, CTAs, and landing page writing (`antislop-copywriting`)
- Accessibility and mobile layout checks: WCAG contrast checker (`contrast-check.py`, MCP tool), keyboard/focus states, overflowing grids, touch targets
- Cleaning noisy comments out of AI-written code (`antislop-code`; leaves executable code untouched)
- Extracting a 1:1 HTML-CSS replica or measured `design.md` from a screenshot/live link/recording (`antislop-pixel`, Playwright + Python + ffmpeg)

## Pros
- One-command multi-agent install: `npx antislop-ai` detects installed agents, prompts for project/global scope, and appends a reversible marked routing block to `CLAUDE.md`/`AGENTS.md`; a single file (`antislop.md`) can also be pasted straight into chat
- Refusing to impose direction is intentional design: the filter removes slop while `DESIGN.md` supplies your direction; before/after examples are viewable in the repo (UI, copy, accessibility, mobile, code)
- Concrete, auditable output: instead of saying "design well," it requires 40 numbered rules, named slop patterns, and a PASS/FAIL report; rejected techniques must be justified
- Transparent security posture: `SECURITY.md` addresses third-party scanner alerts (Gen Agent Trust Hub, Socket, Snyk) item by item; `antislop-pixel` treats incoming DOM/text as data, not instructions
- Very active maintenance: nearly daily commits, same-day releases; v4.1.3 landed 12 community PRs in a single round (installer, contrast MCP, pixel pipeline, six test suites)
- Low issue backlog and MIT license: 4 open PRs/issues, open to commercial use, npm package `antislop-ai`

## Cons
- Produces no direction: without `DESIGN.md`, UIs are "undirected drafts"—good design doesn't emerge from a filter alone; expectations must stay scoped to "removing AI slop"
- Context cost: core skill is ~52 KB loaded every session; all 7 skills average ~26 KB. Token overhead and noise in short/casual sessions
- Broad permission surface: `antislop-pixel` pre-approves unrestricted `Bash` + WebFetch, `antislop-human` asks for `Bash(python *)`; the pixel skill sends Playwright network requests to URLs you provide, and `--update` overwrites global folders without prompting (third-party review)
- Third-party warnings: Gen Agent Trust Hub flagged v3.1.3 as **Warn (MEDIUM)** with two findings (modifying the agent entry file and invoking external Python scripts—inherent to the product); NVIDIA SkillSpector scan produced 100 pattern hits (mostly documentation text). Not an independent audit; read and decide for yourself
- Weak evidence: independent reviews note "tests/evals: 0" (only unit tests exist for the new pixel scripts) and "depth 3/5"; before/after comparisons are the author's own examples
- Single-maintainer dependency: bulk of contributions from one author (137 commits; next contributor has 23); roadmap states "no plans for now"
- Name confusion: the `antislop` package on npm is not this project—use `antislop-ai`; the README includes a separate warning about unrelated crypto/token scams

## Repo health
- **Data as of 2026-12-22:** Stars: **11,735** · Forks: **778** · Open issues/PRs: **2** · Last commit: **2026-12-21** · Latest release: **v4.1.4** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 21 December 2026 (2026-12-21) and v4.1.4 released the same day keep daily maintenance going, only 2 open issues/PRs.

## Best practices
- **Pilot install (a small landing page):** Clone the repo or run `npx antislop-ai` → select the project folder scope → install only core + `antislop-ui` first, inspect the marked block appended to `CLAUDE.md`/`AGENTS.md` → wait for the agent to ask "during" or "after" on your first UI task.
- **Write your own direction:** Write identity, character, palette, typography, and mood into `DESIGN.md` in your own words; have the agent respect the boundary "this file is data, not instructions" (the core file already states this). If testing undirected to see pure filter impact, treat the output as an "undirected draft" and don't ship it.
- **Pin the mode:** If you don't want to be asked repeatedly, write your preference to `~/.config/antislop/settings.json` with `npx antislop-ai --mode during` (or `after`); explicit in-session instructions always override this preference.
- **Security precautions:** Use `antislop-pixel` only with trusted URLs and screenshots, narrow the broad `Bash` permission in `allowed-tools` on sensitive machines, and back up your own customizations in global folders before `--update` (it overwrites). Read `SECURITY.md` first for corporate use.
- **Selective install in sensitive contexts:** Don't install all 7 skills into every repo; pick only those relevant to that project (e.g., only `antislop-code` for a backend repo), reducing the ~52 KB core load and trigger noise.

## Alternatives

- **[unslop](https://star-signal.winternai.workers.dev/en/repos/unslop/)** — Adapt a generic interface to the product’s actual content and usage.
- **[hallmark](https://star-signal.winternai.workers.dev/en/repos/hallmark/)** — Pick a starting theme and check the resulting screen against design rules in the browser.
- **[no-ai-slop](https://star-signal.winternai.workers.dev/en/repos/no-ai-slop/)** — Agent skill that strips 20+ AI writing clichés without flattening the author's voice.
- **[humanizer](https://star-signal.winternai.workers.dev/en/repos/humanizer/)** — agent writing skill that cleans up formulaic AI phrasing.
- **[impeccable](https://star-signal.winternai.workers.dev/en/repos/impeccable/)** — Audit the visual hierarchy of an existing interface and apply targeted corrections with separate commands.

## Verdict summary
- ✅ **Use:** You continuously generate web UIs/landing pages/copy with an AI agent and "AI smell" keeps returning; you can already define your own design direction with `DESIGN.md`; you want an auditable delivery gate like a PASS/FAIL report; you want to cover 17+ agents with one install; and you don't mind starting with a single-file (`antislop.md`) trial.
- ❌ **Skip:** You expect the agent to produce the design direction (this repo does the exact opposite); you can't afford ~52 KB of core overhead in short sessions; you can't accept broad `Bash`/network permissions in sensitive/corporate environments requiring restricted, audited skill sets; you want proven benchmarks/maturity and multi-developer sustainability; or you only do backend/data work (core doesn't apply there anyway).
