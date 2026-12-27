# wingmode — open-source Windows desktop agent that flies your desktop by voice and vision, asking your own press before anything permanent (an open alternative to OpenAI Skydive)

**Repo:** https://github.com/fursonek/wingmode · **Language:** Rust · **License:** MIT or Apache-2.0

## What does it do?
Wingmode is an open-source desktop agent for Windows 10/11 that does the task you give it by voice (Ctrl+Space) or text: it reads the screen and moves the mouse and keyboard for you (computer use — an AI that sees the screen and clicks). It positions itself as an open alternative to OpenAI Skydive: it runs on your own API key (Claude, OpenAI, Gemini, OpenRouter) or on a local model such as Ollama/LM Studio, with no account and no telemetry. For permanent steps like sending, paying, deleting for good, running commands or typing into password fields, the model's word is not enough — only your own real key press or click, made after the card appeared, can approve what the card names.

## Use cases
- Everyday voice tasks: "Open Notepad and write a shopping list for pancakes," turning on dark mode, and model-free quick commands like scrolling or clicking
- Cross-app chores: renaming desktop screenshots by date, dragging a file into a new email and filling it in (Send stays with you)
- Drafting work: "Read this page and draft a reply, do not send it" — the produced text is shown on the Island to read and copy
- Private work on a local model: Ollama/LM Studio plus the **Local only** setting; requests and screenshots never leave the PC, and password managers and apps on your list are blacked out
- Lending eyes and hands to other agents: MCP server via `wingmode mcp setup claude-code` (or codex/cursor/vscode), and MCP client support to add external tools to your own spoken tasks
- Bounded terminal flights: `wingmode fly "tidy this sheet" --live --only Excel --budget 0.05` — one app plus a cost ceiling

## Pros
- The safety rule lives in code, not in the model: send/pay/delete/run/password steps are approved only by a real press made after the question appeared; the card names what the yes does in Wingmode's own words — a page, a voice from a video or another program cannot make one (SECURITY.md states this explicitly)
- Privacy by default: speech is recognized on your PC (Parakeet, 25 languages), there is no telemetry, and keys stay in Windows Credential Manager, never in a file; password managers and your own never-touch list are blacked out before a screenshot leaves the PC, and password/PIN fields never reach the model
- Model independence and cost transparency: four cloud providers or any OpenAI-compatible local server; each flight's cost shows on the Island and stops at your limit; loop and step-limit guards stop runaway flights by themselves
- Speed and lightness: Rust, no browser engine inside, ~17 MB installer (voice model ~466 MB more); control-based steps send the window's controls first and a screenshot only when it helps; model-free simple commands run in ~0.06 s
- Control and audit: the default Preview plans the first step and touches nothing until you switch to **Live**; Esc pressed twice returns control anywhere; every action and its approver is logged on your computer (`wingmode log show`, `wingmode doctor --privacy`)
- Dual MIT/Apache-2.0 license, MCP server + client, and a CLI sharing the app's settings

## Cons
- Very young and single-handed: created December 19, 2026, v0.2.0 on December 25; one contributor, 59 stars — maintenance rests entirely on one person, and only the latest release gets fixes (SECURITY.md)
- Windows only: needs 64-bit Windows 10/11; the core builds and is tested on Linux, but the parts that see and act are written for Windows, with macOS/Linux still "planned"
- Unsigned, no automatic update: first launch means bypassing the blue SmartScreen warning ("More info" → "Run anyway"); each release lists SHA256 checksums, but there is no certificate trust
- No proven success rate: no public benchmark score such as OSWorld and no independent review; unlike Skydive, which watches the whole desktop as live video, Wingmode sees movement only when it looks again — the README says so plainly
- Known open problems: the Parakeet voice-model download fails with HTTP 416 (the upstream archive was replaced on December 25; issues #3/#4 are still open), and voice costs a separate ~466 MB download
- Safety judges one step at a time: a delete button labeled "Continue," or a chain of innocent-looking steps that adds up to harm, can pass the rules — SECURITY.md does not hide this, and sensitive work needs "ask before every action"; with a cloud model screenshots go to your chosen provider, and notifications can bypass the blackout list
- Weak ground: games, remote desktops and administrator apps, where Windows does not let Wingmode press anything; model-free simple commands are English/Polish-focused

## Repo health
- **Data as of 2026-12-27:** Stars: **59** · Forks: **8** · Open issues: **6** · Last commit: [2026-12-25](https://github.com/fursonek/wingmode/commit/51cad11578a1e890b2c25b1bb39ef0e854e10331) · Latest release: [v0.2.0](https://github.com/fursonek/wingmode/releases/tag/v0.2.0) (2026-12-25) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/fursonek/wingmode)
- Assessment (2026-12-27): **active but very young** — created December 19, v0.2.0 released December 25; with one contributor and 59 stars the tempo rests on a single person.

## Best practices
- **Scenario:** First run, building trust → **How to use:** Stay in the default Preview; give a single-step reversible task ("open Notepad, write a list") and watch the plan — switch to **Live** only where the final step (send/delete) stays yours
- **Scenario:** Email/sending work → **How to use:** Use the "draft, do not send" pattern: Wingmode drags the file in and fills it, you press Send; never approve without reading the exact step named in Wingmode's own words on the card
- **Scenario:** Privacy on sensitive screens → **How to use:** Pick a local model via Ollama/LM Studio, turn on **Local only**, and put password managers and sensitive apps on the never-touch list; verify what goes where with `wingmode doctor --privacy`
- **Scenario:** Cost and scope limits → **How to use:** Constrain terminal flights with `--only <app>` and `--budget`; watch the per-flight cost on the Island — step-limit and loop guards stop flights themselves, but the budget is yours to set
- **Scenario:** Delegating screen work to another agent → **How to use:** Connect the MCP server with `wingmode mcp setup claude-code`; the same approval gate applies, start in preview, and audit who approved what with `wingmode log show --last`

## Alternatives
- **OpenAI Skydive** — if you want the official, signed experience that watches the whole desktop as live video; trade-off is ChatGPT Pro/Business Premium pricing and OpenAI models only (macOS/Windows)
- **Freefall** — if you mainly work on Mac; it sends a screenshot plus accessibility text every step, and on Windows it is a terminal preview acting in one app
- **Opensky** — if you need macOS/Linux/Windows together and a signed installer (0.9.10); trade-off is an Electron app (~179 MB), and its saved-workflow replay does not exist in Wingmode
- **DeskDive** — if the smallest download (~6 MB) and a terminal agent engine are enough; Wingmode's confirmation cards and password-blackout list have no documented equivalent there

## Verdict summary
- ✅ **Use:** If you are on Windows and want voice-driven screen tasks with your own cloud key or a local model, where send/pay/delete can only be approved by your own physical press — starting in Preview before going Live.
- ❌ **Skip:** If you need macOS/Linux, a signed mature product with a public benchmark score, or must run this single-maintainer v0.2.x on a critical machine; or if your tasks live in games, remote desktops or admin apps.
