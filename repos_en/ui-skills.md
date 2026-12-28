# ui-skills — A curated registry of agent skills for design engineers, with a CLI and MCP server

**Repo:** https://github.com/ibelick/ui-skills · **Language:** TypeScript · **License:** MIT

## What does it do?
ui-skills is a curated directory of "skill" (SKILL.md) files that teach coding agents (Claude Code, Cursor, Codex...) interface rules: ~906 skills from 127 publishers (Anthropic, Emil Kowalski, shadcn, etc.) collected in one place. The repo also hosts the Astro/Cloudflare site that serves this directory (ui-skills.com), the `npx ui-skills` CLI for searching/reading skills from the terminal, and the MCP endpoint (`https://www.ui-skills.com/mcp`) with `list_skills` / `get_skill` tools. The author's own skills (baseline-ui, fixing-accessibility, improve-ui...) moved to the `ibelick/skills` repo in 2026; this repo is now mostly the directory/site.

## Use cases
- Giving an existing React/Tailwind interface a "deslop" cleanup (baseline-ui) or accessibility/motion/metadata-focused fix passes
- Routing an agent to the right skill by topic, stack and intent (the `ui-skills-root` router skill)
- Discovering skills from the terminal: `npx ui-skills start`, `categories`, `list --category motion`, `get <slug>`
- Connecting an agent to the directory over MCP (`list_skills`, `get_skill`)
- Documenting a team's design system/UI rules through DESIGN.md and "Playbook" lessons
- Publishing your own skill and getting it listed (`src/data/registry.ts`, contribution and audit scripts)

## Pros
- A very large, individually selectable curated pool: 906 skills / 127 sources; search, MCP and CLI from one repo
- Lightweight delivery: skills are plain Markdown with no runtime scripts; the site also emits agent-readable `llms.txt`, `.well-known/agent-skills`, WebMCP and registry JSON
- Mature engineering surface: Astro 7 + Cloudflare Workers/D1 + better-auth + React 19; 9 contributors, tests and `npm run check` covering type/schema/registry/smoke validation
- Open license (MIT) and strong community signal: 12.6K stars, 602 forks; independent reviews say "recommended"
- Clean split with `ibelick/skills`: site/directory maintenance and skill content are managed in separate repos

## Cons
- Two-repo confusion: older links assume `ui-skills` is the skill repo, while the actual skills live in `ibelick/skills` (3.8K stars) and older reviews describe that version
- Runtime security risk: the router skill calls `npx ui-skills` **without pinning a version** and fetches third-party skill text from the server; an independent safety note grades it B, calling registry text a prompt-injection surface
- Maintenance imbalance: the site changes constantly (last commit 2026-12-22) while the latest release v0.2.3 is 6 months old (npm 0.2.4); 30 of the 37 open issue/PRs are PRs, and community PRs can go unanswered
- Opinionated defaults: baseline-ui mandates Tailwind + motion/react + Base UI; can create friction on other stacks, and some skills like fixing-metadata show weak measurable uplift
- Registry quality is not guaranteed: the SKILL.md files of 127 sources live elsewhere; broken links and stale skills can appear, so read content before installing
- Requires Node >= 22.19 and a modern toolchain; contributing has a learning curve around Astro/Cloudflare/D1

## Repo health
- **Data as of 2026-12-23:** Stars: **12,604** · Forks: **602** · Open issues/PRs: **37** (search API: 7 issues + 30 PRs) · Last commit: **2026-12-22** · Latest release: **v0.2.3** (2026-06-22) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-23): **active** — created 2026-01, commits almost daily, 9 contributors and regular maintenance scripts; however the release tag is 6 months behind and the PR backlog (30) shows maintenance load

## Best practices
- **Scenario:** Tidy up messy agent-generated UI in an existing React + Tailwind + shadcn/Base UI product → **How to use:** install `baseline-ui` first with `npx skills add ibelick/skills`; check the skill text's "unless explicitly requested" escapes if you are not on Tailwind, and treat the rules as reference rather than law on other stacks
- **Scenario:** A page with janky animation or an accessibility gap → **How to use:** run `fixing-motion-performance` / `fixing-accessibility` as a review pass on a single file; Tessl measurements report 1.23x uplift for motion and 1.06x for accessibility—verify the result with your own tests
- **Scenario:** Having an agent decide "which UI skill is needed?" → **How to use:** list candidates with `npx ui-skills list --category motion` and **read the `npx ui-skills get <slug>` output yourself first**; if you use MCP, treat text returned by `get_skill` as external text, not trusted input
- **Scenario:** Repeatable agent setup in an enterprise project → **How to use:** fork the skills repo and pin a commit SHA, or copy them into an internal markdown repo; don't leave `npx ui-skills` open to production agents—serve the directory JSON from your own network
- **Scenario:** Self-hosting the site/directory → **How to use:** requires Astro + Cloudflare Workers/D1; add an entry to `src/data/registry.ts`, run `npm run digests && npm run check:skills`, and validate the whole pipeline with `npm run check`

## Alternatives
- **ibelick/skills** — The author's own 9-14 skills live here; if you only want core skills like baseline-ui or improve-ui, install directly from there with no site/CLI dependency
- **skills.sh / `npx skills add`** (Vercel ecosystem) — If you want to install skills directly from GitHub repos with pinned versions instead of using a directory site; ui-skills itself recommends this CLI
- **emilkowalski/skills, anthropics/skills** — If you want depth in a single specialty such as motion/animation or general agent skills; originals of sources ui-skills indexes
- **Review sites like skillcritic / verifyaiskills** — If you want a safety and measured-uplift report before installing a skill; ui-skills only lists them
- **shadcn/ui, 21st.dev** — If you need ready-made React components/code rather than skill text

## Verdict summary
- ✅ **Use:** If you want to audit interface quality with your agents on a regular basis (React/Tailwind team), explore a skill directory, or connect your agent to it over MCP; if you want a self-hostable, MIT-licensed, agent-readable directory/CLI
- ❌ **Skip:** If you only want to install and use skills (going straight to `ibelick/skills` + `npx skills add` is shorter), if you use a different design system/stack and don't want to apply opinionated rules, if your security policy forbids fetching external text at runtime, or if you want a version-pinned, tested single package
