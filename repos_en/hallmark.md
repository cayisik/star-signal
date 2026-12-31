# hallmark — Design skill that "refuses to look like AI": 50 themes, in-browser linting, and layered quality gates

**Repo:** https://github.com/Nutlope/hallmark · **Language:** CSS/HTML/JS (+Python) · **License:** MIT

## What does it do?
A design skill written for Claude Code, Codex, Cursor, and OpenCode. When building a page, it selects three themes from a 50-material catalog, structures the page around "what the visitor came for," and lints the output in a **real browser**. Its lint rules target signals that "read as machine-generated": an eyebrow above every heading, tracked-caps labels, a single colored word in a headline, pages built out of empty frames, heroes that don't hold the viewport, email signups at the bottom of every page, and "thank you" forms that submit nowhere. A reviewer with a clean context gets the final say. Built by Together AI.

**Repository layout.** Of 860 files in the [inspected Git tree](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92), 9 sit at the root. Leading directories by file count include `site/` (627), `skills/` (187) and `eval/` (14). The most frequent extensions under `site/` account for 215 `.css`, 182 `.webp` and 125 `.jpg` files. 4 source files match test naming patterns, including [skills/hallmark/scripts/theme.test.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/theme.test.mjs) and [skills/hallmark/scripts/capture.test.mjs](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/scripts/capture.test.mjs). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/verify.yml](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/.github/workflows/verify.yml) for triggers and runner environments.

## Use cases
- Eliminating the "AI slop" look when generating landing pages and marketing pages.
- Auditing or redesigning an existing page by name.
- Gating design decisions (contrast, focus, reduced-motion, mobile layout) automatically.
- Enforcing a consistent design standard across different agents (Claude Code, Cursor, Codex, OpenCode).
- Codifying a team's "we wouldn't ship this" threshold.

## Pros
- **Concrete, measurable gates:** Instead of saying "make it prettier," the Floor layer **never ships** broken contrast, focus, reduced-motion, fabricated content, or broken mobile layouts.
- **In-browser linting:** Checks against actual rendered output rather than a static rule list—far fewer false positives in practice.
- **Theme catalog:** 50 materials break up the repetitive "bootstrap look"; includes a path for requesting customizations.
- **Multi-agent:** The same skill works in Claude Code, Codex, Cursor, and OpenCode.
- **MIT and free:** Usable in commercial projects; can be tried via usehallmark.com.
- **Widely adopted fast:** 72k stars and a 50-theme catalog; the MIT license is open to commercial use.

## Cons
- **Heavy repo:** ~233 MB (theme images + site). Expensive to clone and load into agent context.
- **No releases:** No version tags; installation is via git/clone, making pinned versions and changelog tracking difficult.
- **Taste is subjective:** The "AI tell" checklist is useful but can be restrictive; an intentional design choice (e.g., a single colored word) might be falsely rejected.
- **Not brand-agnostic:** Default themes and rules are general-purpose; adapting them to a corporate brand system requires substantial customization.
- **43 open issues + 57 open PRs** and single-team stewardship; no long-term maintenance guarantee.
- Primarily CSS/HTML/JS—the Python portion is small; you need to inspect the skill files to read the agent-side logic.

## Repo health
- **Data as of 2026-12-23:** Stars: **72,184** · Forks: **4,193** · Open issues/PRs: **100** (43 issues + 57 PRs) · Last commit: **2026-11-11** · Latest release: **none** · Last push: 2026-11-11 · Archived: no
- Assessment (2026-12-23): **maintained** — last commit and last push 2026-11-11, no release tags; after the active pace in late October, no new commits for 6 weeks.

**Development history.** The [30 commits examined on the default branch](https://github.com/Nutlope/hallmark/commits/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/) span 9 distinct dates from 2026-10-30 through 2026-11-11. Of these, 19 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Initial setup → **How to use:** Clone the repo and pull only the skill files and the themes you need into your project; don't dump all 233 MB into agent context.
- **Scenario:** Quality gate → **How to use:** Make the Floor layer a mandatory CI step (contrast/focus/reduced-motion) so failing output cannot be merged.
- **Scenario:** Brand alignment → **How to use:** Narrow the theme catalog with your own color/typography tokens; relax lint rules to match team standards rather than turning them off blindly.
- **Scenario:** Redesign → **How to use:** Run the "audit" step first, collect the findings as a list, then fix them one by one instead of regenerating the entire page at once.
- **Scenario:** Review → **How to use:** Run the reviewer in a clean context (a fresh session); otherwise it will approve with the same bias.

**Worked example.** Compare two themes on one brief with realistic titles, empty states and errors. Trace score changes to rules. A distinctive theme still fails when text clips.

Related source — [eval/briefs.json](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/eval/briefs.json).

## Alternatives

- **[anti-slop](https://star-signal.winternai.workers.dev/en/repos/anti-slop/)** — Use one set of rules to flag generic patterns in both interface design and written copy.
- **[unslop](https://star-signal.winternai.workers.dev/en/repos/unslop/)** — Adapt a generic interface to the product’s actual content and usage.
- **[impeccable](https://star-signal.winternai.workers.dev/en/repos/impeccable/)** — Audit the visual hierarchy of an existing interface and apply targeted corrections with separate commands.
- **[ai-design-skills](https://star-signal.winternai.workers.dev/en/repos/ai-design-skills/)** — Pre-built skill collection teaching AI coding agents Tailwind-based, single-brand landing page and Figma design rules.

## Verdict summary
- ✅ **Use it:** If you're generating landing/marketing pages with an agent and want to automate the "don't look like AI" threshold; or if you want to enforce contrast and accessibility gates.
- ❌ **Skip it:** If you expect completely bespoke art direction; don't want to carry a 233 MB repo; or need versioned/pinned installs and a long-term maintenance contract.
