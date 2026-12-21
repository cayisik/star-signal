# replica-skill — 11 Claude skills that analyze an app and rebuild its features from scratch

**Repo:** https://github.com/Jakeschincariol/replica-skill · **Language:** Python (helper tools) · **License:** MIT

## What does it do?
An 11-part "app cloning" pipeline written for Claude Code: `/replica-recon` maps the target app's screens, flows, and data model; `/replica-architect` plans the stack and schema; `/replica-design` rebuilds the design system; `/replica-build` constructs it screen by screen; `/replica-backend` adds auth/payments; `/replica-test` writes Playwright tests; `/replica-diff` scores feature parity; `/replica-entrepreneur` reads real user reviews to surface differentiating fixes; `/replica-brand` rebrands it; `/replica-launch` and `/replica-deploy` ship it live. The idea is simple: learn the features and flows, don't copy code/art/branding, rebuild and sell it as your own product. The skills chain output files inside a `replica/` directory, and each can also run standalone.

## Use cases
- Spinning up a fast MVP/prototype by learning from an existing flow (e.g., appointment scheduling, invite/survey tools).
- Product discovery: building a screen inventory, data model, and feature matrix for a target app.
- Competitor analysis: gathering user complaints from reviews to craft a positioning angle.
- Design system extraction: generating color/typography/spacing tokens from screenshots.
- Tech debt cleanup: scanning your clone for leftover original names, domains, or colors (`sweep.py`).
- Agent workflow reference: learning Claude Code plugin structure, multi-step skill chaining, and stdlib Python tooling.

## Pros
- **End-to-end and free:** 11 steps from recon to deploy, MIT-licensed, no API keys or signup required; installs as a plugin or by copying folders.
- **Tools actually work:** 6 stdlib Python tools (imgdiff, parity, reviews, contrast, sweep, listing) totaling ~2,250 lines; 57 tests pass locally (Python 3, <1s) with no network access.
- **Clear output contract:** Each step writes files under `replica/` (`recon.md`, `features.csv`, `tokens.json`) that the next step reads; parity score and missing-item lists are concrete.
- **Brand/copyright awareness:** Rebranding is mandatory, and `sweep.py` blocks deployment if it finds the original's name, domain, or colors; includes a pre-deploy preflight check.
- **Honest boundaries:** "No perfect clone," complex apps take weeks/months, recon gives realistic size estimates upfront; review quotes require source links, fabrication is forbidden.
- **Well packaged:** Marketplace/plugin manifest, 39 files, crisp single-page README, sample outputs; high community interest (7.7k stars, 1.4k forks).

## Cons
- **Maintenance has stopped:** Single commit (October 3, 2026), no updates for 33 days, no releases; 10 open issues and 10 PRs have piled up with zero merged. The developer launched other skill repos around the same time (`seed-skill`, `closer-skill`, `console-skill`, `hunter-skill`) — a serial release strategy with no support on this repo.
- **Plugin install is broken:** `/plugin install` appears to succeed but fails to load with "Path escapes plugin directory" (issue #18, October 30); three separate fix PRs are open and unmerged. The documented install path doesn't work today; manual folder copying is required.
- **High legal risk:** "Clone any app" implies commercial cloning; copyright (UI/copy/visuals), trade dress, trademark, patent, and platform ToS risks fall on the user. The README says "consult a lawyer," but the tools don't technically guarantee compliance; the "clean-room" claim is questionable for AI-generated code.
- **ToS and scraping gray area:** Reviews and App Store/G2/Capterra pages are collected via "human-speed reading"; bulk reading outside official APIs/RSS may violate site terms. If an account agreement prohibits competitive use, the skill falls back strictly to public sources — which is often insufficient.
- **Limited depth:** All 11 `SKILL.md` files total ~1,130 lines (~100 lines on average). Recon is limited to screenshots and the user's own account; backend/security/scaling steps aren't enough to build a production app.
- **Clone quality depends on the model:** "Clones any app" is a marketing claim; things like spreadsheets or music catalogs are explicitly out of scope. Parity score and imgdiff are helpful signals, not acceptance tests.
- **App Store/Play risk:** Risk of "copycat" rejection (App Store 4.1) and trademark complaints; `listing.py` checks for this partially, not exhaustively.
- **Ecosystem/commercial funnel:** Acts as a showcase driving traffic to opusjake.ai and other skills; no guarantee it stays free.

## Repo health
- **Live (2026-12-03):** Stars: **11,242** · Forks: **2,071** · Open issues/PRs: **48** · Last push: 2026-10-03 · Latest release: none
- Last commit: **October 3, 2026** · Stars: **7,667** · Forks: 1,359 · Open issues: **10** (count of 19 includes PRs) · Open PRs: **10** (merged: 0)
- Release: **none (v1.0, single commit)** · 39 files · ~66 KB · 11 skills · 6 Python tools · 57 tests
- Assessment: **stagnant / one-off drop** — high star and fork interest, but the codebase is frozen and a reported install bug remains unfixed.

## Best practices
- **Scenario:** Installing → **How to use:** `/plugin install` is unreliable right now; run `git clone` then copy via `cp -r replica-* ~/.claude/skills/`. Outside Claude Code, paste a single `SKILL.md` into chat (works without the Python tools).
- **Scenario:** Legal pre-check → **How to use:** Check the target's ToS, copyright/trademark status, and patent risk before cloning; rebrand as "your own product," don't commit the original's screenshots to the repo, and don't deploy until `sweep.py` passes cleanly.
- **Scenario:** Narrowing scope → **How to use:** Instead of "all of X," pick the core paid workflow (e.g., booking an appointment); document screen counts and flows during recon, and separate must/should/could in `features.csv`.
- **Scenario:** Review analysis → **How to use:** Use official APIs/RSS (Apple customer reviews RSS, HN Algolia, Reddit API) or a manually curated CSV; include a URL on every row; `reviews.py` already drops rows without links and flags themes with fewer than 3 reviews as "thin."
- **Scenario:** Release readiness → **How to use:** Don't deploy before `/replica-diff` must-haves are complete; don't go live until `/replica-deploy` preflight (tests, parity, sweep, listing) passes; separately verify App Store/Play "copycat" guidelines.
- **Scenario:** Maintenance → **How to use:** Since the repo isn't updated, fork it; apply the fixes for #18 and #10 yourself or inspect open PRs, and pin a version.

## Alternatives
- **Building your own product from scratch** (Claude Code + standard spec) — no legal risk, slower but clean.
- **v0 / Lovable / Bolt** — Fast UI prototyping; your own design rather than a clone.
- **ShipFast / create-t3-app** — SaaS boilerplate for auth, payments, and landing pages; no cloning.
- **Open-source clones (Cal.com, Documenso, Plausible)** — Use in accordance with their licenses; ready-made and mature.
- **AppFollow / G2 / Sensor Tower** — Review and market analysis; the manual counterpart to `replica-entrepreneur`.
- **Trademark/patent attorney** — Mandatory step for commercial cloning; tools are no substitute.

## Verdict summary
- ✅ **Use it:** You build fast MVPs/prototypes with Claude Code, want to learn an app's flows to build your own niche product, like the recon/parity/rebranding discipline, knowingly accept the legal risks, or want to study the skill architecture as an example.
- ❌ **Skip it:** You plan to make a 1:1 copy or "sell it quickly" (copyright/trademark/ToS risk), need enterprise compliance, expect plugin installation to work out of the box, want active maintenance and support (no updates for 33 days), expect production-grade backend/security, or want to scrape review sites.
