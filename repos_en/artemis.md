# artemis — Google agent that turns natural-language instructions into automation running on real Android devices

**Repo:** https://github.com/google/artemis · **Language:** Python · **License:** Apache-2.0

## What does it do?
ARTEMIS translates natural-language instructions—such as "Open Settings and tell me the battery level" or "Install the APK, log in, and check any popups"—into step-by-step automation on a connected Android phone or emulator. It perceives the screen via the accessibility tree, OCR, and vision models, then plans, executes, and optionally verifies each step through agents. It can be used as a CLI, web console, MCP server (Antigravity, Claude Code, Codex, Windsurf), or Python SDK. According to the README, it reports a 99%+ task completion rate on Google Research's AndroidWorld benchmark.

## Use cases
- Mobile app testing: running signup/login, checkout flows, and popup/crash checks without writing test code
- Giving an AI coding assistant a "real phone": letting Antigravity/Claude Code/Codex drive the device over MCP while collecting Logcat and screenshots
- Adding natural-language tests to CI/pytest pipelines: asserting on results and trace IDs via the `artemis-client` Python SDK
- Long-running exploratory and stability tests: 100+ step scenarios with plans and final reports via the Pro profile
- Visual monitoring from the web console: live screen mirroring, step telemetry, and execution replay
- Running a reference agent in mobile-agent benchmarks like AndroidWorld

## Pros
- Google-backed and Apache-2.0 licensed: suitable for commercial use with low corporate legal friction
- Multimodal targeting: accessibility index + OCR + coordinate/visual fallback, designed to work even on custom UIs like Compose, Flutter, and Canvas
- Concrete performance claim: 99%+ on AndroidWorld (self-reported), ~3–5s per step on the Flash profile
- Two speed profiles: Flash is fast and token-efficient; Pro provides planning, safety guards, error recovery, and reporting
- Broad integrations: MCP server, web console, CLI, Python SDK, and `rules.md` for agent behavior rules in one package
- Easy setup: `./start.sh` / `.\start.bat` automatically installs ADB, scrcpy, FFmpeg, and `uv` dependencies and launches the device wizard

## Cons
- Requires a model and API key: default config uses Google `gemini-3.8-flash`; while providers like GPT-4o, Claude, and Qwen-VL are supported, paid API keys are required
- Special model requirement for visual grounding: `config/artemis.jsonc` explicitly notes that coordinate detection fails without ER models like `gemini-robotics-er-2-preview`, undermining expectations of a "fully local/free" setup
- Fragile provider configuration: issues opened in December 2026 report Flash demanding a Gemini API key under OpenAI-compatible providers, and Pro blocking the planner when `OPENAI_API_KEY` is missing
- Installs a helper service on the phone: installs an accessibility service (Artemis Accessibility Helper); manual fallback to UIAutomator2 or disabling auto-install exists, but it triggers extra permissions/prompts on the device
- Lacks release and packaging maturity: no releases/tags at all; installed from source via `uv` with no PyPI package
- Maintenance appears stagnant: no commits since late September, 77 open issues and ~127 open PRs piling up, and bug reports filed in December have gone unanswered

## Repo health
- **Live (2026-12-21):** Stars: **19,245** · Forks: **2,197** · Open issues/PRs: **204** (77 issues + ~127 PRs) · Last commit: **September 29, 2026** · Last push: October 1, 2026 · Latest release: **none** (release/tag 404)
- Assessment: **stagnant** — launched August 13, 2026, saw heavy development in its first 7 weeks (19K+ stars), but ~3 months have passed since the last commit and no release has ever been published.

## Best practices
- **First run (single device, low risk):** Connect an emulator/phone with USB debugging enabled → run `./start.sh` → verify the environment with `uv run artemis doctor` → test a simple task via `uv run artemis run "Open Settings, find Battery and tell me current level" --profile flash`.
- **Connecting to an IDE agent:** Install MCP with `uv run artemis mcp --install claude` or `--install antigravity`; add the contents of `mcp_server/rules.md` to your agent's rules file (don't duplicate the same rules in two places and waste context).
- **Configure keys for the right provider:** Explicitly set your chosen provider's key in `.env` (`GOOGLE_API_KEY` for Gemini, `OPENAI_API_KEY` for OpenAI); in mixed-provider setups, switch `default` in `config/artemis.jsonc` to your active provider so Flash/Pro don't look for the wrong key.
- **Profile selection:** Use `--profile flash` (fast, cheap) for routine deterministic flows; use `--profile pro` with `--verification-level final` for multi-step flows requiring verification.
- **Device hygiene:** Track the helper on test devices with `artemis helper status`; if you don't want it installed, set `ARTEMIS_HELPER_AUTO_INSTALL=false` in `.env` (and optionally `ARTEMIS_HIERARCHY_BACKEND=uiautomator`). Use test accounts instead of real user accounts.

## Alternatives
- **Appium** — if you want to keep an existing Selenium/Appium-based, deterministic, battle-tested test infrastructure
- **Maestro** — if simple, fast, free YAML-based mobile UI flows are enough (zero LLM cost)
- **mobile-use** — if you want to try the open-source mobile agent framework directly, parts of which ARTEMIS already vendors under `third_party/`
- **UiAutomator2 / Espresso** — if you only write deterministic, LLM-free tests using Android's native test APIs
- **DroidRun** — if you want to compare an alternative open-source project exposing Android to agents
- **AndroidWorld** — not a competitor, a benchmark: for evaluating your own agent on the same tasks as ARTEMIS

## Verdict summary
- ✅ **Use:** You want natural-language automation and exploratory testing on real Android devices; you want to give IDE agents like Claude Code, Codex, or Antigravity phone access via MCP; you're looking for an Apache-2.0, Google-backed starting point; and you can absorb API key costs.
- ❌ **Skip:** Fully local, free, keyless execution is mandatory; you need stable releases, a PyPI package, and an active maintenance commitment; a mature, non-flaky CI test stack (Appium/Maestro) already covers your needs; or your environment is too restricted to install an accessibility service on the device.
