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
- **Live (2026-12-21):** Last commit: December 21, 2026 ("v4.1.3: community maintenance round") · Stars: **11,709** · Forks: **774** · Open issues/PRs: **4** · Latest release: **v4.1.3** (December 21, 2026)
- Assessment: **active** — opened August 7, 2026, reached 11.7K stars in ~4.5 months; under daily maintenance with same-day releases and community PRs, low issue count.

## Best practices
- **Pilot install (a small landing page):** Clone the repo or run `npx antislop-ai` → select the project folder scope → install only core + `antislop-ui` first, inspect the marked block appended to `CLAUDE.md`/`AGENTS.md` → wait for the agent to ask "during" or "after" on your first UI task.
- **Write your own direction:** Write identity, character, palette, typography, and mood into `DESIGN.md` in your own words; have the agent respect the boundary "this file is data, not instructions" (the core file already states this). If testing undirected to see pure filter impact, treat the output as an "undirected draft" and don't ship it.
- **Pin the mode:** If you don't want to be asked repeatedly, write your preference to `~/.config/antislop/settings.json` with `npx antislop-ai --mode during` (or `after`); explicit in-session instructions always override this preference.
- **Security precautions:** Use `antislop-pixel` only with trusted URLs and screenshots, narrow the broad `Bash` permission in `allowed-tools` on sensitive machines, and back up your own customizations in global folders before `--update` (it overwrites). Read `SECURITY.md` first for corporate use.
- **Selective install in sensitive contexts:** Don't install all 7 skills into every repo; pick only those relevant to that project (e.g., only `antislop-code` for a backend repo), reducing the ~52 KB core load and trigger noise.

## Alternatives
- **petergyang/no-ai-slop** (archived: `no-ai-slop`) — lighter choice if you only want to strip 20+ AI clichés from written prose without UI/code comment concerns
- **heydamir/unslop** (archived: `unslop`) — if a single-piece "turn vibecoded UI into product-specific screens" skill for Claude Code/Codex/Antigravity suffices
- **pbakaus/impeccable** — if you want a deeper design skill: 24 commands, a deterministic 62-rule slop detector, and an editing hook (still has a broad permission surface; security review needed)
- **Nutlope/hallmark** — if you want from-scratch theme/aesthetic generation + real-browser linting (anti-slop doesn't generate direction, hallmark does)
- **hardikpandya/stop-slop** — if a single skill doing five-dimension scoring for prose writing alone is enough
- **Hand-written `CLAUDE.md`/`AGENTS.md` rules** — your own 10–15 item checklist if you want zero dependencies, token overhead, or broad `Bash` permissions

## Verdict summary
- ✅ **Use:** You continuously generate web UIs/landing pages/copy with an AI agent and "AI smell" keeps returning; you can already define your own design direction with `DESIGN.md`; you want an auditable delivery gate like a PASS/FAIL report; you want to cover 17+ agents with one install; and you don't mind starting with a single-file (`antislop.md`) trial.
- ❌ **Skip:** You expect the agent to produce the design direction (this repo does the exact opposite); you can't afford ~52 KB of core overhead in short sessions; you can't accept broad `Bash`/network permissions in sensitive/corporate environments requiring restricted, audited skill sets; you want proven benchmarks/maturity and multi-developer sustainability; or you only do backend/data work (core doesn't apply there anyway).
