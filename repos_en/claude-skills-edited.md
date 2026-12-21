# claude-skills-edited — shortened, credited one-off snapshot of 59 open Claude Code skills

**Repo:** https://github.com/hsynozdamar-byte/claude-skills-edited · **Language:** Markdown (SKILL.md + TS/TSX scripts) · **License:** Mixed — per-skill MIT (55) and Apache-2.0 (2)

> Note: The root `LICENSE` is a policy note rather than an SPDX license; that's why GitHub shows `NOASSERTION`.

## What does it do?
An "edited copy" archive gathering 59 skills published by authors like Addy Osmani, Anthropic, Corey Haines, Emil Kowalski, Matt Pocock, shadcn, GSAP, Vercel, ibelick, and Jakub Krehel into a single clone. It does three things: trims descriptions under 200 characters (since Claude Code displays skill descriptions in a constrained list), turns long MUST/NEVER lists into concrete defaults and decision rules, and moves details into a `references/` folder. It also converts 6 personas from `agency-agents` into Claude Code subagents. Every folder has a `SOURCE.md` (original repo, author, license), the root has `THIRD-PARTY-NOTICES.md`, and the README asks users to star the original authors.

## Use cases
- **59 skills in one clone:** Design, marketing, SEO/ASO, a11y, GSAP/Lottie, shadcn, mobile screens, code discipline — all in one repo.
- **Description budget issues:** Swapping in pre-shortened versions of long descriptions when your Claude Code skill list overflows.
- **Simplifying long skills:** Starting from shorter-bodied versions of bloated skills like `impeccable`, `frontend-design`, and `anatomy`.
- **Attribution/licensing template:** Copying the `SOURCE.md` + `THIRD-PARTY-NOTICES.md` layout when publishing your own skill pack.
- **Subagent templates:** 6 ready-made role files like `reality-checker`, `minimal-change-engineer`, and `ai-code-security-auditor`.
- **Quick evaluation:** Testing an agent's behavior with a 4 KB condensed version before committing to a skill.

## Pros
- **Measured brevity:** All 59 `SKILL.md` files total **335 KB**, median body is **4.3 KB**, and the longest description is **199 characters** (the "under 200" claim holds, 59/59). A low-context-overhead set.
- **Genuinely good attribution hygiene:** All 59 folders include `SOURCE.md`; `THIRD-PARTY-NOTICES.md` distinguishes 37 "adapted" + 22 "third-party" skills and notes which files changed. This level of care is rare in random "awesome" lists copying the same skills.
- **Trimming claim is verifiable:** `frontend-design` is 9.4 KB upstream vs. 6.4 KB here (~32% shorter). Portions of long prose were moved under `references/`, leaving a one-line pointer in the main file.
- **License awareness:** The two Apache-2.0 skills carry license text in their folders (`frontend-design/LICENSE.txt`, `impeccable/UPSTREAM-LICENSE` + `NOTICE`); `anatomy` includes its own `LICENSE`.
- **Plain markdown, no lock-in:** No model, API, or account needed; installs via `cp -R`. Easy to read and adapt to your own rules.
- **Subagents written with tool constraints:** Theatrical persona fluff was stripped out, keeping checklists and gate rules like "default NEEDS WORK."

## Cons
- **Single commit, single contributor, zero releases:** Published all at once on October 14, 2026 (1 commit, 0 issues, 0 PRs, 0 forks). No maintenance promise; treat it as an archive.
- **Measurable staleness:** `impeccable` in this copy is **v4.5.1**, while upstream is **v4.10.0** as of November 23, 2026. Five minor releases behind in five weeks; the same risk applies to all 59 skills since there is no update mechanism.
- **Missing MIT copyright notices:** MIT requires the copyright notice to accompany the work. Only 3 of the 59 folders contain a license file; the rest only **link** upstream in `SOURCE.md`. Fine for hobby use, but legal teams will flag it in commercial/enterprise distribution.
- **"Better" claim is unmeasured:** 37 skills are said to be rewritten, but there are no diffs, evals, or before/after tests. In `frontend-design`, alongside trimming there are additions not present upstream — so "shorter" proves length, not quality.
- **Nearly anonymous account:** 4 repos, no bio, 25 stars. Loading code and prompts into an agent without reading them means blindly executing third-party prompts.
- **Contains scripted skills:** `impeccable` includes a launcher (`scripts/impeccable`) that downloads a binary on first run; 31 TS + 26 TSX files also come with skills like `app-store-screenshots`. The README says "read before running"—take that seriously.
- **Format lock-in:** The 6 subagents use Claude Code's subagent format (`agents/*.md`, tool restrictions). They won't work as-is in other harnesses like pi/Hermes, nor can they be loaded as skills.
- **Not in Turkish:** The README is bilingual, while the skills are English-only; local tone or requirements need an extra language layer.

## Repo health
- **Live (2026-12-03):** Stars: **63** · Forks: **1** · Open issues/PRs: **0** · Last push: 2026-10-14 · Latest release: none
- Last commit: **October 14, 2026** (`87bb414`, single commit) · Stars: **25** · Forks: **0** · Open issues: **0** · Latest release: **none** (0 releases)
- Created: October 14, 2026 · ~2.4 MB (10 MB cloned) · 1 contributor · 59 skills + 6 subagents, 372 markdown files
- Assessment: **stagnant / one-off release** — solid content quality, no freshness guarantee

## Best practices
- **Scenario:** Claude Code skill list is overflowing → **How to use:** Pull only the 3–5 skills with long descriptions; run `diff <upstream>/SKILL.md skills/<name>/SKILL.md` to inspect changes and copy just the `description` line into your own file. Don't adopt the whole body blindly.
- **Scenario:** A skill whose upstream is newer → **How to use:** Install upstream first for active repos like `impeccable`, `shadcn`, and `gsap-*`; read this copy as a "shortened starter draft," not a runnable release.
- **Scenario:** Non-Claude Code harnesses like pi / Hermes → **How to use:** `cp -R skills/<name> ~/.agents/skills/` (frontmatter-compatible). Do not copy `agents/*.md` as skills; convert their contents into `AGENTS.md` rules or command templates and remap tool names to your harness.
- **Scenario:** Scripted skills (`impeccable`, `app-store-screenshots`) → **How to use:** Read `SKILL.md` and the launcher under `scripts/` first; don't run in air-gapped environments since it downloads a binary on first run; pin to an upstream tag.
- **Scenario:** Team / long-term usage → **How to use:** Fork this repo, keep only the skills you take in your own repo, add upstream as a second remote, and run `git log upstream -- skills/<name>` every quarter to check drift. Otherwise you'll silently run stale copies.
- **Scenario:** Publishing your own skill pack → **How to use:** Copy the `SOURCE.md` + `THIRD-PARTY-NOTICES.md` structure verbatim, but also include the MIT copyright text inside each folder (the step this repo skipped).

## Alternatives
- **Original repos** (anthropics/skills, vercel-labs/agent-skills, shadcn-ui/ui, greensock/gsap-skills…) — always the first choice when freshness and license clarity matter; **9 upstreams from this collection already have dedicated reviews in the archive**: `impeccable`, `marketingskills`, `emilkowalski-skills`, `skills` (Matt Pocock), `anatomy`, `hairline`, `ECC`, `andrej-karpathy-skills`, `agent-skills`.
- **skills.sh / `npx skills add`** — offers per-skill installation and update flows; cleaner if you don't want all 59 in one clone.
- **Your own `SKILL.md` set** — pick 5–10 skills from this repo, trim the descriptions, and write the bodies to match your own rules; healthiest long-term option.
- **`vercel-web-design-guidelines` / `frontend-design` (local)** — both skills are already installed on your machine; pulling them from this collection adds no value.

## Verdict summary
- ✅ **Use:** If you want a quick "which skill do I need?" scan, a shorter version of bloated skill descriptions, an example of attribution/licensing structure, or inspiration from 6 subagent specs; as a one-off reading/porting reference.
- ❌ **Skip:** If you need a versioned, up-to-date skill source for production; if you plan to install all 59 at once; if you are distributing commercially where full MIT copyright notices must be preserved; if you plan to run scripted skills like `impeccable` without reading them.

> Review basis: GitHub API (metadata, commits, contributors, releases, issues/PRs), repo tree measurements (59 `SKILL.md` + 372 md files, frontmatter description lengths, body sizes, license file scan), README/`THIRD-PARTY-NOTICES.md`/`SOURCE.md` contents, and diffs against upstream files for `frontend-design` and `impeccable`. Skills were not installed or executed; output quality and the effect of the "tighter bodies" claim were not measured.
