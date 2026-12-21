# jev-ultrafast — Fast web agent that selects from numbered page elements without looking at screenshots

**Repo:** https://github.com/browser-use/jev-ultrafast · **Language:** Python · **License:** MIT

## What does it do?
Traditional browser agents read screenshots and generate action text; this experiment instead converts visible controls on the page at each step into a numbered table like `[1] button · Change ticket type` and asks TypeSafe's Jev model "which action + which element" in a single request. Text generation only falls back to a small LLM when `TYPE_TEXT` is chosen; everything else is a closed action set such as click, select, scroll, and wait. Model output never turns into selectors, coordinates, or JavaScript; it operates strictly over observed nodes.

Important note: according to the README, this idea has now been folded into the `browser-use` package as **ultrafast mode** (`Agent(task, mode='ultrafast')`, and the `bu-ultrafast` model on the cloud side). This repository is kept online as the original experimental release of the Browser Use × TypeSafe collaboration.

## Use cases
- Single-step, clearly scoped form and search flows: flight search, hotel filtering, opening a Wikipedia article
- Studying or forking the fast web agent concept and the "select instead of write" (System One model) architecture
- Prototyping a low-latency action layer for your own browser agent (readable core of ~6 files total)
- Debugging by inspecting action/element probabilities at each step through a local observer UI (port 8766)
- Testing the TypeSafe Jev + open-source small text model combination in your own scenario

## Pros
- Fast: by the README's own benchmark, the Google Flights task takes 7.1 seconds; 3/3 passed across 6 alternating runs, median duration dropped 9.45 s → 7.09 s (roughly a 25% reduction), browser protocol calls dropped 1,092 → 101
- Small, auditable codebase: `agent.py` holds the entire loop, `snapshot.js` handles atomic DOM reading; model output never becomes a selector, JS, or shell command
- Safety checks: pre-click target validation, staleness and occlusion checks; rendering protection on hidden tabs
- MIT license, Python, `uv sync` setup; offline tests and validation via `scripts/check_guards.py` without calling models
- Free inspection UI: numbered elements, probabilities, and a "choose next step" pause in the local inspector

## Cons
- **Effectively discontinued as a standalone product:** The README explicitly states it is "now ultrafast mode inside Browser Use"; the repo is an archive of the original experiment. The `browser-use` package is recommended for new work
- Mandatory external services: TypeSafe API key (for decisions) + a text model key such as OpenRouter; does not run free/locally
- Low maturity: 214 open issues/PRs, no releases/tags at all; setup is not copy-and-run—it requires cloning + `.env` + enabling remote debugging in Chrome
- Narrow scope (MVP per README): shadow DOM, iframes, canvas, file uploads, new tabs/popups, nested scrolling, and custom keyboard controls are unsupported; the `DONE` decision requires independent verification
- Tightly coupled to provider: open issues show the decision endpoint is hardcoded to `api.typesafe.ai`, returns 401 on alternatives like Vercel AI Gateway, and decoupling the provider has been requested
- Narrow benchmark: single task, single browser profile, three runs (self-measured); not a general reliability claim
- Field-reported behaviors: task-failure issues such as getting stuck in a loop while browsing catalogs (browsing items instead of sorting them)

## Repo health
- Last commit: **2026-11-30** · Stars: **25,111** · Forks: 1,920 · Open issues/PRs: **214** · Latest release: **none** (no releases/tags) · Created: 2026-09-16 · Last push: 2026-11-30 (GitHub API, 2026-12-21)
- Assessment: **maintained** — Not marked archived on GitHub and has a commit 3 weeks ago, yet the README explicitly positions the project as the "original experiment" moved into `browser-use`; standalone development has effectively stopped.

## Best practices
- **In a new project:** Instead of cloning this repo, use `pip install browser-use` → `Agent(task, mode='ultrafast')` (or `model: "bu-ultrafast"` in the cloud); you get the same idea along with longer multi-step tasks.
- **If studying the architecture:** `uv sync` → add `TYPESAFE_API_KEY` and `TEXT_MODEL_API_KEY` (OpenRouter; `inception/mercury-2.5` with reasoning off in the example) to `.env` → `uv run jev` and trace step-by-step using "Choose next" in the `http://127.0.0.1:8766` inspector.
- **Chrome connection:** On initial setup run `uv run browser-harness --doctor` and grant remote debugging permission in Chrome. Use a separate, empty profile — tabs are shared with the active Chrome profile.
- **Adapting to your own scenario:** Test with `examples/run.py --url ... --goal '...'`; tie success to your own verification script (e.g., route/date checks like `examples/flights.py`) rather than trusting the agent saying `DONE`.
- **Before going to production:** Review the 214 open issues and out-of-scope controls (shadow DOM, iframe, canvas, upload); add post-click state verification and memory/content checks on critical flows.

## Alternatives
- **browser-use (built-in ultrafast mode)** — The official continuation of this repo; primary choice for new projects
- **UMBR-A/BLUE-WIZARD** — A completely local / API-key-free open-source Jev alternative using the same wire format
- **dennisonbertram/jev-browser** — If you want the same "numbered control table" idea as a standalone library (slower: median 10.1 s)
- **Playwright / Stagehand + LLM** — If you want to build your own decision logic with full control and broad browser coverage
- **Browser Use Cloud `bu-ultrafast`** — If you want to proceed with a hosted service without managing infrastructure and browsers

## Verdict summary
- ✅ **Use:** For new products, Browser Use's built-in ultrafast mode; also this repo to study, fork, or prototype narrow single-step form/search flows using the System One / "select, don't write" approach.
- ❌ **Skip:** If you are looking for a mature, independently maintained library with releases; if running without paid external APIs like TypeSafe/OpenRouter is required; or if you will automate complex multi-step production workflows involving iframes, canvas, or file uploads.
