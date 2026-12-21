# learnharness — local AI tutor app that starts from where you stopped understanding and teaches subjects using a persistent knowledge graph

**Repo:** https://github.com/amosblomqvist/learnharness · **Language:** TypeScript · **License:** AGPL-3.0

## What does it do?
LearnHarness (Electron + Next.js) is an open-source desktop app that uses an AI agent as a tutor. It first gauges where your understanding breaks down via questions, maps out a dependency graph toward your goal, builds each step on what you already know, and tracks the reasoning you type into "think aloud" boxes as well as your performance in practice sessions. What you learn accumulates in a persistent knowledge graph as propositions and reasoning chains, so new sessions never start from scratch. Chats, the graph, settings, and API keys stay in plain files on your device; you bring your own model key (provider API, subscription link, installed Claude Code CLI, or custom OpenAI-compatible local endpoint).

## Use cases
- Learning difficult technical topics from scratch (math, physics, distributed systems, ML) and having the agent pinpoint where you get stuck
- Adding PDFs, lecture slides, or photos to generate auto-cropped figures, visual explanations, and interactive demos
- Importing your own notes into the knowledge graph to see links between ideas and source sessions
- Spaced, adaptive problem practice (the agent adapts questions and hints based on your reasoning)
- Writing your own plugin / using the community plugin catalog (MCP SDK and templates are in the repo)
- A study tool for teachers and students that runs entirely on their own device with data and keys kept local

## Pros
- Pedagogy-first agent: instead of dumping answers, it measures gaps and runs a predict → explain → check loop at every step; repairs misconceptions before building on top of them
- Persistent knowledge graph: cross-session context, idea connections, and links back to source sessions; generates practice questions from it
- Local-first and free: no subscriptions or markups, data and keys stay on device; learning records can be inspected as plain files
- Model freedom: provider API keys, OpenAI-compatible local servers, Claude Code CLI, subscription links; cloud, custom server, or on-device (Parakeet) dictation
- Inspectable: system prompts are visible and editable; open TypeScript code (AGPL-3.0)
- Very rapid development: launched October 16, 2026, 18.7k stars in two months; nearly daily commits, releases every few days; macOS/Windows/Linux + in-app updates
- Ecosystem: plugin system, `examples/plugins/` templates, and third-party forks (MasteryHarness, twig, Proxmox/iPad fork)

## Cons
- **AGPL-3.0:** If you modify the app and serve it over a network, you must open-source your changes; cannot be embedded in a closed commercial product
- **Very young (~2 months old):** File/graph formats, plugin interfaces, and settings may change; no long-term compatibility guarantees
- **High open backlog:** 1,027 open items = 443 issues + 584 PRs. This points to a maintenance bottleneck; the vast majority of PRs are waiting
- **Source build risk:** One independent benchmark review reports that install succeeded while source build and test commands failed (a single, low-confidence data point; official installation should be done via DMG/installer)
- **Platform friction:** The Windows installer is unsigned (SmartScreen warning); macOS only provides an Apple Silicon signed DMG; web search (Tavily/Brave/Exa/Firecrawl/DeepSeek) and cloud dictation require separate keys and extra cost
- **"Local storage ≠ offline":** Model calls still go to providers; the live cost meter does not track subscription/CLI/custom endpoint costs
- **Stale knowledge risk in the graph:** If an incorrect proposition enters the graph, it returns in every session; periodic auditing/manual deletion is required

## Repo health
- **Live (2026-12-21):** Stars: **18,699** · Forks: **2,173** · Open issues/PRs: **1,027** (443 issues + 584 PRs) · Last commit: **December 20, 2026** · Latest release: **v0.9.3** (December 21, 2026) · Created: October 16, 2026 · Last push: December 20, 2026 · Not archived
- Assessment: **active** — 18.7k stars in 2 months, 2,173 forks; commits almost daily, a release every 5 days; issue/PR queue is growing rapidly.

## Best practices
- **Pilot (with official installer):** Install the official DMG/Windows installer/Linux AppImage rather than building from source → pick one model provider → observe the gauge → plan → teach steps in a single session with a small goal ("what is a derivative").
- **Cost control:** For the first week, try a cheap model + installed Claude Code CLI or a local OpenAI-compatible endpoint; add a web search key only when needed, and remember the live cost meter doesn't count subscription/CLI spend.
- **Knowledge graph hygiene:** Before moving to a new topic, review wrong/incomplete propositions in the graph; check the source session link of every claim added to the graph; verify your own imported notes as "propositions."
- **Working with PDFs/lecture notes:** Drag or attach notes into the window; the agent can crop slide figures and generate arrow-annotated visual explanations — cross-check critical claims against the original PDF.
- **Development/plugins:** After `npm ci && npm run plugins:setup && npm run dev`, experiment by editing system prompts; start your own plugin from `docs/plugin-authoring.md` and `examples/plugins/`, and note `npm test` uses fixtures/fake providers without spending real API keys.

## Alternatives
- **Your own prompts + ChatGPT/Claude/DeepSeek** — if you want to understand a one-off topic without needing graph/session tracking: zero setup and simpler
- **Khanmigo / Brilliant / Duolingo** — if you want ready-made curated content/pedagogy and don't care about bringing your own model or local data
- **Anki** — if spaced repetition alone is enough rather than adaptive instruction
- **MasteryHarness / twig / lukemxlr/learnharness** — if you dislike an upstream release or want your own deployment like a Proxmox server + iPad support (separate forks, same AGPL)
- **agentmemory / claude-mem** — actually a different job: if you want cross-session memory for a coding agent; LearnHarness aims to teach.

## Verdict summary
- ✅ **Use:** If you want a tutor app that starts "where your understanding stops," tracks across sessions, and keeps your data and keys on your device; if AGPL-3.0 works for you (personal/educational use); and if you want a fast-evolving tool with free model choice and plugin extensibility.
- ❌ **Skip:** If you plan to embed it in a closed-source commercial product (AGPL); if you need maturity signals like plugin/file-format stability and low issue load (2 months old, 1,027 open items); if you don't want unsigned installers/SmartScreen warnings on Windows; if fully offline operation is mandatory; or if you don't want to install a heavy desktop/agent distribution just to ask a one-off question.
