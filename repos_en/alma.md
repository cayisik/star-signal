# alma — GUI client that shows herdr coding agents as chats and is itself a multi-provider agent harness for desktop and phone

**Repo:** https://github.com/yetone/alma · **Language:** Go · **License:** MIT

## What does it do?
Alma is the desktop (macOS/Windows/Linux) and phone (iPhone/Android) GUI client for herdr, the runtime coding agents live in: it shows every Claude Code, Codex and pi agent as a clean chat and surfaces which one needs you. It is also a full agent harness of its own (harness — agent skeleton): it chats with OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter and any compatible API, with skills, MCP, a built-in browser and local memory. Threads live in a database on your machine and your keys talk straight to your providers; phones pair over an end-to-end encrypted relay or directly on the same Wi-Fi.

## Use cases
- Watching every herdr agent in one list: Claude Code, Codex, pi (and omp/Antigravity/OpenCode/Grok Build) as chats with folded steps and formatted code, grouped into Needs input / Working / Done
- Answering from your phone: a push when an agent asks something; reply, tap a multiple-choice button or approve a command from your desk or iPhone/Android
- Remote Screen: see and drive your computer's whole desktop from a paired phone
- Alma's own agent: multi-provider chat without herdr, mid-thread model switching, web search and fetch, file and shell tools, subagents and artifacts such as documents and charts
- Readable memory: what Alma remembers across conversations is shown in a list you can edit or forget, instead of opaque notes
- Bot rooms: a message opening with "@name" wakes only that Bot, and a slow Bot still gets to finish its answer (the subject of the latest commit)

## Pros
- Two products in one app: the herdr GUI client plus a standalone multi-provider agent that works with your own keys even without herdr
- Platform breadth: macOS, Windows and Linux on the desk; iPhone/iPad (TestFlight) and Android APK in the pocket — all free and MIT-licensed
- Local-first privacy: conversations stay on your machine, keys go straight to providers; phone pairing is end-to-end encrypted over the relay, or direct on the same Wi-Fi with no relay at all
- Agent-management focus: whoever waits on your approval rises to the top, workers stay quiet, finished agents notify — you stop hunting blocked sessions across terminals
- Editable memory and tools: skills, MCP servers, a drivable built-in browser and a Chromium extension that works in your own signed-in tabs
- Fast maturation: 68 contributors and 6,688 stars in three days; the Electron sidecar `alma-server` is being ported to Go while the Node server keeps running as a child process, so nothing breaks mid-flight

## Cons
- Very young and explosive: created December 24, 2026; 505 open issues and 1,046 forks show a support load far beyond a three-day-old repo
- No GitHub release: `releases/latest` returns 404 and distribution runs through alma.now, so versioning, signing and the update chain are not visible in the repo
- Complex architecture: Go desktop plus a half-ported Go server plus a child Node `alma-server` plus vendored and patched Mygo — three server technologies at once, with high maintenance and debugging cost
- Immature mobile side: iPhone is TestFlight beta only and Android is an APK; both phone apps depend on pairing with a desktop computer and do not stand alone
- Bot-routing bugs still landing: the latest commit fixes "@name" in a room waking the wrong Bot and interrupting a slow one (#701) — multi-Bot use is still being polished
- Dependency risk: if herdr or a provider API changes, the client can silently break; and while the app is free, with no key of your own the model bill is still yours

## Repo health
- **Data as of 2026-12-27:** Stars: **6688** · Forks: **1046** · Open issues: **505** · Last commit: [2026-12-27](https://github.com/yetone/alma/commit/266a82bdf62baf668e0863abf44f1f04ee1030ef) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/yetone/alma)
- Assessment (2026-12-27): **active but very young** — an extraordinary tempo with 68 contributors and 6,688 stars in three days; but no GitHub release and 505 open issues lag behind the maturity.

## Best practices
- **Scenario:** Running several coding agents at once → **How to use:** Start agents in herdr panes and keep Alma's "Needs input" group on top; when a question arrives as buttons, read it and tap once — jump to the real terminal only when needed
- **Scenario:** Clearing the approval queue from your phone → **How to use:** Pair your computer with Alma (relay is encrypted); answer from the push notification, and drive the screen with Remote Screen for long jobs — on the same Wi-Fi, connect directly and skip the relay entirely
- **Scenario:** Waking the right Bot in a room → **How to use:** Open the message with "@name ..."; with the latest fix only the named Bot wakes, a slow Bot finishes its answer, and "Stop" still stops at once
- **Scenario:** Standalone use with your own keys → **How to use:** Without herdr, pick a provider, enter your key and switch models mid-thread; review the memory list actively in the first week — it is editable and forgettable by design
- **Scenario:** Building from source → **How to use:** Needs Go, Node 22+ and pnpm 10; run `pnpm install`, `pnpm build:server`, then `go run .` inside `desktop-native` — the server starts as a child process on port 23001+

## Alternatives
- **herdr's own terminal** — if raw panes are enough; no chats, grouping or phone answering
- **Happy-style phone clients** — if you only want to answer agents from your phone; no multi-provider agent of its own, memory or Remote Screen
- **General chat UIs such as Open WebUI / LibreChat** — if you need no herdr integration; they do not turn panes into chats or sort who is waiting
- **T3 Code** — if watching agents in one panel is enough; no bot rooms, phone pairing or editable memory

## Verdict summary
- ✅ **Use:** If you run several Claude Code/Codex/pi agents in herdr at once and want whoever needs your approval on top and answerable from your phone — or a multi-provider agent of your own with editable memory on your own keys.
- ❌ **Skip:** If you would put a three-day-old, release-less repo with 505 open issues into a critical flow; if iPhone use must be a permanent non-TestFlight install; or if you need neither herdr nor an agent of your own (then a plain terminal suffices).
