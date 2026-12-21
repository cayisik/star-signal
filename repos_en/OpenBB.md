# OpenBB — "connect once, consume everywhere" data integration layer (Python, Excel, Workspace, MCP, REST)

**Repo:** https://github.com/openbq-org/OpenBB · **Language:** Python · **License:** Custom (NOASSERTION, not OSI-approved)

> ⚠️ **Address note:** The canonical address was `OpenBB-finance/OpenBB`. Today this URL redirects to **`openbq-org/OpenBB`**; `openbq-org` was created on September 11, 2026, while the old org `OpenBB-finance` (2021) still exists separately. This is a sign of a **repo ownership transfer**: the 75K stars moved with the transfer. Before using it, verify via `openbb.co` and the PyPI `openbb` package, and note that links in the README still point to the old org.

## What does it do?
OpenBB is an Open Data Platform (ODP) that aggregates public data into a single Python interface. After `pip install openbb`, commands like `obb.equity.price.historical("AAPL")` let you access equities, crypto, derivatives, fixed income, economic, and machine learning data. It serves the same data simultaneously to your Python environment, OpenBB Workspace, Excel, MCP servers, and REST APIs—which is what the "connect once, consume everywhere" architecture stands for.

## Use cases
- Pulling multi-source financial data from a single API in research/quant workflows.
- Connecting your own data (proprietary/licensed) to ODP and consuming it through a standard interface.
- Providing visualizations and AI agents to analysts via Workspace (pro.openbb.co).
- Pulling data into spreadsheets with the Excel add-in without switching to Python on the modeling side.
- Giving your own AI agent financial data tools via the MCP server.
- Serving data to other applications via the REST API.
- Teaching/workshops: demonstrating multi-source data integration in a single interface.

## Pros
- **Data blending power:** unifies dozens of providers under one schema; switching providers does not require changing code.
- **Multi-surface architecture:** Python, Excel, Workspace, MCP, and REST share the same data; teammates using different tools draw from the same source.
- **Mature ecosystem:** active since 2020, 100+ contributors, release discipline (openbb-v5.0.0 and ODP v2.0.0, September 30, 2026), active issue traffic.
- **Open core + commercial UI:** ODP is open source, Workspace is commercial; you can choose between enterprise support and the community edition.
- **MCP support:** built-in bridge to grant your own agents data access.
- **Well-documented:** detailed Python and Workspace references on docs.openbb.co.

## Cons
- **Unclear license (NOASSERTION):** not an OSI-approved license; it has custom terms. Before using it in a commercial/closed product, have legal review the license text—assuming it is "like MIT" is risky.
- **Ownership/organization change:** the repo moved under `openbq-org`, and the old `OpenBB-finance/OpenBB` address redirects there. Most images and links in the README still point to the old org; this inconsistency warrants supply-chain caution (verify the official website and PyPI when installing).
- **Free data ≠ quality data:** default providers require API keys/quotas or serve delayed data; enterprise-grade data (PIT, adjusted prices, corporate actions) mostly lives in paid extensions.
- **Heavy dependency stack:** a 2.4 GB repo and numerous sub-packages (`openbb-core`, provider extensions); version conflicts and install times can be frustrating.
- **Breaking releases:** changes such as the v5/ODP v2 transition and "dropping Python 3.10 support" can break older code.
- **Learning curve:** the `obb` namespace is large; figuring out which provider populates which field takes time.
- **Commercial Workspace:** the visual UI and enterprise features are paid; the open-source portion is limited to the data layer.

## Repo health
- **Live (2026-12-03):** Stars: **76,009** · Forks: **7,947** · Open issues/PRs: **115** · Last push: 2026-11-29 · Latest release: **ODP** (2026-09-30)
- Last commit: **November 1, 2026** (`53d4dcc`) · Stars: **75,009** · Forks: 7,832 · Open issues: **102** · Latest release: **openbb-v5.0.0 / Open-Data-Platform-v2.0.0 (September 30, 2026)**
- Created: December 20, 2020 · 100+ contributors · ~2.4 GB repo · Default branch: `develop`
- Assessment: **active** — steady release and contribution traffic; license and org change should be verified separately

## Best practices
- **Scenario:** Initial setup → **How to use:** Install the official PyPI package with `pip install openbb`; prefer the package path over cloning and installing directly from the GitHub URL. Read the license text (`LICENSE`) based on your intended use.
- **Scenario:** Choosing a provider → **How to use:** Check `docs.openbb.co/python/reference` to see which provider supplies the fields you need; prototype with a free provider and move to a paid one for production.
- **Scenario:** Adding your own data → **How to use:** Use ODP's provider extension structure and compare behavior against the samples under `examples/`; test schema transformation separately.
- **Scenario:** Agent integration → **How to use:** Expose only the required data endpoints on the MCP server; prefer cached/read-only access over live data.
- **Scenario:** Version upgrades → **How to use:** Use a versioned package instead of `develop`, and run your own test suite before upgrading (v5 and dropping Python 3.10 make this mandatory).

## Alternatives
- **yfinance / pandas-datareader** — lighter if free price data alone is enough.
- **Financial Modeling Prep / Polygon / Databento** — direct provider APIs; less abstraction and more control without the ODP layer.
- **Microsoft Qlib** — quantitative research and backtesting; a research framework rather than a data layer.
- **Vibe-Trading / TradingAgents** — data + agents + backtesting together, if you are willing to absorb LLM costs.
- **Bloomberg / Refinitiv** — enterprise, paid, licensed data if you need PIT and adjustment guarantees.
- **pandas-datareader + your own cache** — lowest-friction path for small teams.

## Verdict summary
- ✅ **Use:** If you want to aggregate multi-source financial data into a single interface, share it across Python/Excel/Workspace/MCP, and layer your own data onto an open-source core.
- ❌ **Skip:** If you plan to use it in a closed commercial product before license terms are clarified; if you do not want a 2.4 GB dependency stack; or if you require enterprise-grade PIT/adjusted data guarantees (which live in the paid tier).
