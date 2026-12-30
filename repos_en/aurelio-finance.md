# aurelio-finance — Local-first personal finance app focused on net worth and portfolios (with optional AI advisor)

**Repo:** https://github.com/LosaLosSantos/aurelio-finance · **Language:** Python (backend) + TypeScript (frontend) · **License:** MIT

## What does it do?
Aurelio is a wealth management and financial planning app that keeps your records on your own machine (in a single SQLite file). It brings together bank/brokerage assets, your portfolio (cost basis, gains, dividends), true ETF holdings (look-through), liabilities/real estate, and cash flow in one place. An optional AI advisor ("Ask Aurelio") runs using your own OpenRouter key and presents every proposed change as an approval card.

**Repository layout.** Of 451 files in the [inspected Git tree](https://github.com/LosaLosSantos/aurelio-finance/tree/5c4d41bc6106746c5e9075d3c7895abb54391eec), 6 sit at the root. Leading directories by file count include `backend/` (246), `frontend/` (174) and `wiki/` (18). The most frequent extensions under `backend/` account for 239 `.py`, 1 `.example` and 1 `.ini` files. 194 source files match test naming patterns, including [backend/tests/test_fx.py](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/backend/tests/test_fx.py) and [backend/tests/conftest.py](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/backend/tests/conftest.py). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/.github/workflows/ci.yml) and [.github/workflows/publish-wiki.yml](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/.github/workflows/publish-wiki.yml) for triggers and runner environments.

## Use cases
- Net worth tracking: consolidating banks, brokerages, cash, and liabilities on a single screen
- Portfolio tracking: position cost basis, profit/loss, dividends
- ETF X-ray: fund breakdown by country, sector, company, and currency; fund overlap analysis
- Financial planning: recurring investments, mortgage/debt plans, savings rate, required return for goals
- AI advisory: chat answered from your records, web-search-backed analysis; "analyst + confidant" debate and synthesis
- Privacy-focused usage: completely local tracking without ever enabling AI

## Pros
- Records stay completely local; a single `data.db` file is easy to back up, with no cloud dependency
- MIT license; risk-free trial on synthetic data via `./start.sh --demo`, with macOS/Linux/Windows support
- AI is optional and cost-transparent: the README provides a real benchmark table of $0.007–$0.64 per query
- Distinct positioning from classic budgeting apps: focused on wealth/portfolio + ETF holdings analysis rather than budgeting
- Serious documentation: wiki guides + a "How Aurelio reasons" (14 KB) explainer doc; CI, pytest, and npm test are present
- Simple setup and updates: `git clone` + single script; automatic database backup before schema migrations

## Cons
- Very young project: repo created on October 6, 2026 (9 days old), 0 releases; data schema/API may change, no proven maturity yet
- Solo developer (bus factor ≈ 1): maintained by individual accounts belonging to "Loris"; no community contributions visible yet
- "Local" applies only to storage: when AI is enabled, financial records are sent to model providers via OpenRouter — storage and AI processing are separate trust boundaries
- AI usage is paid (your own OpenRouter balance); the default model Claude Opus 5.5 is expensive, around ~$0.64 per analysis
- Developer-oriented setup (Node 22+, uv, git); no Docker image or packaged release, making it hard for non-technical users
- Market data source is not clearly explained in the README; data provider limits or fees could cause issues later
- No bank integrations: data must be entered manually
- Nearly all of its 3.4k stars arrived in the last 9 days — a viral spike, not maturity

## Repo health
- **Data as of 2026-12-22:** Stars: **332** · Forks: **46** · Open issues/PRs: **0** · Last commit: **2026-10-30** · Latest release: **none** · Last push: 2026-10-30 · Archived: no
- Assessment (2026-12-22): **maintained** — last commit and last push 30 October 2026 (2026-10-30), no release and 0 open issues/PRs; development has been stopped for two months with 332 stars/46 forks.

## Best practices
- **New user evaluating Aurelio:** Try `./start.sh --demo` with the synthetic household first; decide whether you trust the UI and numbers before entering your own data.
- **Maximum privacy:** Do not add an OpenRouter key at all; keep the AI section disabled and use it solely for local net worth/portfolio tracking.
- **Cost-conscious AI usage:** Choose a cheap model in chat for routine questions and run expensive analyses infrequently (e.g., weekly); use the README cost table as a budget reference.
- **Using with your own real data:** Back up `backend/data.db` regularly (do not commit it to git); keep your own backups even though an automatic copy is taken before updates.
- **ETF investor:** Use the look-through view to check fund overlap; evaluate it as a local alternative to paid tools like Finary.
- **Early adopter:** Do not make it your sole primary finance tool; run it in parallel first and migrate as releases stabilize.

**Worked example.** Transfer synthetic funds between test accounts. Check opposite balance changes, unchanged total and duplicate handling on reimport.

Related source — [backend/pyproject.toml](https://github.com/LosaLosSantos/aurelio-finance/blob/5c4d41bc6106746c5e9075d3c7895abb54391eec/backend/pyproject.toml).

## Alternatives
- **Ghostfolio** — mature, self-hosted portfolio tracking; if you do not want AI chat or expense tracking
- **Wealthfolio** — desktop (Tauri) portfolio app; simpler setup, local experience without AI
- **Portfolio Performance** — free desktop tool; proven for European ETF analysis, no self-hosting required
- **Firefly III / Actual Budget** — if your primary need is daily budget/expense tracking
- **Finary (commercial)** — if you want a hosted "net worth + AI" experience without setup hassle

## Verdict summary
- ✅ **Use:** Technical users who want their data stored locally, focus on net worth + ETFs/portfolios, are curious about an AI advisor, and are open to early adoption and giving feedback; ideal for demos and personal experimentation.
- ❌ **Skip:** Those looking to entrust permanent financial records to a single tool (very young, no releases), those who require everything including AI to stay local (AI sends records to the cloud), those whose main need is budgeting (Firefly III/Actual Budget), or anyone unwilling to deal with manual setup.
- ↻ **2026-12-03 check:** stars 3,372 → **338**, forks 448 → **68** (−90%). Repo name and URL are unchanged; the API does not indicate the reason (possible GitHub star/fork cleanup or an error in the earlier count). Verdict points are unchanged; do not rely on the numbers without verifying.
