# hallmark — Design skill that "refuses to look like AI": 50 themes, in-browser linting, and layered quality gates

**Repo:** https://github.com/Nutlope/hallmark · **Language:** CSS/HTML/JS (+Python) · **License:** MIT

## What does it do?
A design skill written for Claude Code, Codex, Cursor, and OpenCode. When building a page, it selects three themes from a 50-material catalog, structures the page around "what the visitor came for," and lints the output in a **real browser**. Its lint rules target signals that "read as machine-generated": an eyebrow above every heading, tracked-caps labels, a single colored word in a headline, pages built out of empty frames, heroes that don't hold the viewport, email signups at the bottom of every page, and "thank you" forms that submit nowhere. A reviewer with a clean context gets the final say. Built by Together AI.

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
- **Active:** 845 files, last commit October 29, 2026, regular contributions.

## Cons
- **Heavy repo:** ~233 MB (theme images + site). Expensive to clone and load into agent context.
- **No releases:** No version tags; installation is via git/clone, making pinned versions and changelog tracking difficult.
- **Taste is subjective:** The "AI tell" checklist is useful but can be restrictive; an intentional design choice (e.g., a single colored word) might be falsely rejected.
- **Not brand-agnostic:** Default themes and rules are general-purpose; adapting them to a corporate brand system requires substantial customization.
- **75 open issues** and single-team stewardship; no long-term maintenance guarantee.
- Primarily CSS/HTML/JS—the Python portion is small; you need to inspect the skill files to read the agent-side logic.

## Repo health
- **Live (2026-12-03):** Stars: **65,702** · Forks: **3,660** · Open issues/PRs: **63** · Last push: 2026-11-11 · Latest release: none
- Last commit: **October 29, 2026** (`4f6a46c`) · Stars: **45,114** · Forks: 2,396 · Open issues: **75** · Latest release: **none**
- Created: April 27, 2026 · 845 files · ~233 MB · Default branch: `main`
- Assessment: **active** — regular commits; lacks version tags and a release process

## Best practices
- **Scenario:** Initial setup → **How to use:** Clone the repo and pull only the skill files and the themes you need into your project; don't dump all 233 MB into agent context.
- **Scenario:** Quality gate → **How to use:** Make the Floor layer a mandatory CI step (contrast/focus/reduced-motion) so failing output cannot be merged.
- **Scenario:** Brand alignment → **How to use:** Narrow the theme catalog with your own color/typography tokens; relax lint rules to match team standards rather than turning them off blindly.
- **Scenario:** Redesign → **How to use:** Run the "audit" step first, collect the findings as a list, then fix them one by one instead of regenerating the entire page at once.
- **Scenario:** Review → **How to use:** Run the reviewer in a clean context (a fresh session); otherwise it will approve with the same bias.

## Alternatives
- **impeccable** — in the same problem space, with a command vocabulary (polish/bolder/critique/audit) and 20+ agent support; includes Rust-based tooling.
- **frontend-design / anthropic-frontend-design skill** — more general "good UI" guidance; no browser linting.
- **web-design-guidelines** — accessibility/UX auditing; focused on auditing rather than generating design.
- **v0 / Lovable** — hosted generation; doesn't run inside your agent and offers less brand control.

## Verdict summary
- ✅ **Use it:** If you're generating landing/marketing pages with an agent and want to automate the "don't look like AI" threshold; or if you want to enforce contrast and accessibility gates.
- ❌ **Skip it:** If you expect completely bespoke art direction; don't want to carry a 233 MB repo; or need versioned/pinned installs and a long-term maintenance contract.
