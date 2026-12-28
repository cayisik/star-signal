# freefall — Open-source desktop agent that listens to your voice, sees your screen, and clicks/types for you (an alternative to OpenAI Skydive)

**Repo:** https://github.com/walidboulanouar/freefall · **Language:** Python · **License:** MIT

## What does it do?
Freefall is a desktop agent for macOS (with Windows/Linux in preview) that sees your screen and executes tasks you give it by voice or text: hold ⌃Space ("Talk, it clicks") or type into the popover, it starts planning before you even finish speaking, sends screenshots + accessibility text to your chosen model, runs every command line through a safety gate, and translates it into mouse/keyboard actions. There's no model lock-in: it works with OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek, or local models on your own machine via Ollama/LM Studio/vLLM; on the Mac app it also works keyless with a ChatGPT plan (via Codex CLI). The core idea is routing fast queries to a small "decision model" while saving the big model strictly for planning.

## Use cases
- Everyday voice desktop tasks: "Find Jev in Contacts," opening tabs, scrolling, launching apps/folders, searching in the browser
- Repetitive cross-app clicking/typing (filling forms, scanning lists, pasting templates)
- Hands-free operation: acting in the background in Background mode while you work on other things without moving your cursor
- Guide mode: the agent highlights and draws on screen without clicking—great for training/support walkthroughs
- Triggering screen tasks from other coding agents over MCP (Claude Code, Codex, Cursor; through the same safety gate)
- Risk-free testing in Dry-run first: displays the plan on the live screen without clicking anything

## Pros
- Model independence: swap providers with a single `vendor:model` string, zero vendor SDKs; everything stays on-machine with local models, and Demo mode works keyless/offline
- Designed for speed: partial transcripts are checked while you speak and commands hit the safety gate as soon as they're emitted; instant commands like "scroll, next tab, zoom" run model-free in ~ms
- Safety: default Background mode never hijacks your cursor; prompts for confirmation before sending/deleting/paying/entering passwords, never reads password fields, zero telemetry, keys stored in the login Keychain
- You stay in control: double-pressing Esc within 1 second halts everything, touching the mouse/keyboard pauses Drive/Dry-run; Private mode captures only the chosen app and masks the rest
- Privacy transparency: tells you what goes where before the first frame, menu bar shows the live flow like "Screen → OpenAI"; use local Whisper (`127.0.0.1`) to keep voice on-device
- MIT-licensed, Python brain + native Swift menu bar app; includes an MCP server and `freefall serve` brain server

## Cons
- Brand new and moving breakneck-fast: launched December 15, 2026 and hit 37K stars in 6 days; v0.3.0 isn't mature, and 2,247 open issues/PRs signal heavy maintenance strain
- Unsigned: the macOS DMG lacks an Apple Developer ID (you must bypass Gatekeeper on first launch) and the Windows MSI is unsigned too; Intel Macs are unsupported (Apple Silicon only, macOS 14+)
- Windows/Linux in preview: needs far more testing on real machines—"expect rough edges," says the README; Live (full-duplex voice) mode is also preview, and some backends haven't been run against live yet
- Data leaves the machine (with cloud models): screen frames, audio, and app text go to your chosen provider; keeping it private requires a local model, whose quality/grounding can be weak
- The app is free, you pay model costs: planner + decision model + speech model may bill separately; ChatGPT plan usage also counts against shared plan quotas
- Setup/permission friction: Screen Recording, Accessibility, and Microphone permissions must be granted to `Freefall.app` itself (terminal permissions won't work), and Screen Recording requires Quit & Reopen; screen agents are inherently brittle—pixel targets can miss or click the wrong app, and confirmations can be disabled in settings

## Repo health
- **Data as of 2026-12-22:** Stars: **38,928** · Forks: **6,547** · Open issues/PRs: **2,362** · Last commit: **2026-12-18** · Latest release: **v0.3.0** (2026-12-17) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-18, last push 2026-12-21 and latest release v0.3.0 (2026-12-17); fast pace continues while 2,362 open issues/PRs accumulate.

## Best practices
- **Scenario:** First run, building confidence → **How to use:** Open keyless Demo or **See it work first** dry-run; then in Dry-run mode give a single-step, reversible task on your real screen ("find X in sample list"), watch the plan, and don't switch to Drive until you've verified what it would click
- **Scenario:** Hands-free / running while you work → **How to use:** Keep it in Background mode (cursor stays yours), practice double-Esc and "touch to pause"; never turn off send/delete/payment confirmations in settings
- **Scenario:** Privacy on sensitive projects → **How to use:** Pick a local model via Ollama/LM Studio, enable "Voice stays on this Mac" (local Whisper), and share only a single app in Private mode; verify what's sent via the menu bar and `readiness.json`
- **Scenario:** Accessibility / keyboard shortcut conflicts → **How to use:** If ⌃Space switches input sources, keep the default ⌃⇧Space and verify the talk shortcut in Settings > Shortcuts; check `make doctor` output before granting permissions
- **Scenario:** Delegating screen tasks to agents → **How to use:** Start the `freefall mcp` server on `127.0.0.1` with a bearer token (don't share the token—it grants access to the same brain and screenshots), launch the task in dry-run, and approve it

## Alternatives
- **OpenAI Skydive** — if you want an official, signed, smoother experience and have the budget for ChatGPT Pro (from $100/mo); trade-off is OpenAI models only, macOS only
- **HeyClicky** — if a turnkey product on macOS/Windows is enough (free tier + paid plans, closed source, vendor picks the model)
- **macOS Voice Control + Shortcuts** — if voice control and canned automations without model cost/trust risk suffice; won't plan in natural language
- **Structured API/MCP integration** — if the target app has an API, pick it over screen clicking; far superior to a screen agent for repeatability and auditability

## Verdict summary
- ✅ **Use:** If you want voice-driven screen automation on Mac while picking your own cloud or local model—without Skydive's Pro pricing or single-vendor lock-in—and you're willing to start risk-free with Dry-run/Guide before running in Background mode.
- ❌ **Skip:** If you can't send sensitive data to cloud models and don't trust local model quality; if you're on an Intel Mac; if you require a signed, mature product with low issue counts and Windows/Linux stability; or if you don't want permission/approval overhead for simple one-off tasks.
