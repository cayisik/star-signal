# dardo — Voice-controlled Mac agent that works through your own Claude Code plan (an open alternative to OpenAI Skydive)

**Repo:** https://github.com/manurueda/dardo · **Language:** Rust · **License:** MIT

## What does it do?
Dardo is an open-source desktop agent on the Mac that does what you say by reading the screen and moving the mouse and keyboard for you (computer use — an AI that sees the screen and clicks). It thinks through your own Claude Code and the Claude plan you already pay for (Pro or higher); with no such plan it also works with a ChatGPT plan or a model of your own (such as Ollama/LM Studio). Your voice stays on your Mac: speech-to-text (transcribing speech to text) runs in a local model, and there is no Skydive-style monthly credit meter or separate listening fee.

## Use cases
- Quick voice commands: "Open Notes," "Scroll down," "Press Save" — instant even without a model, in 14 languages
- Typing and replying: "Type I'll be late and send it," "Tell Ana that Thursday at two works" — finds her mail and drafts the reply
- Calendar questions: "When is lunch with Marta?" — looks in your calendar and tells you
- Long chained jobs: "Find a train, put it in my calendar and tell Marta" — done one after another and crossed off a list
- Repeated watching: "Every 10 minutes, see whether Ana has written," or an hourly reminder until you stop it
- Remembering and lists: "Remember that I use Safari," "Put milk on my list" — the small list stays in a screen corner

## Pros
- Clear cost model: listening does not count against your plan and there is no credit anxiety; requests only hit the limit of your own Claude plan, and no new account is needed (the README reports over 4,400 passing tests)
- Privacy by default: speech is transcribed on the Mac with Cohere Transcribe Nano (a 481 MB model, claimed ~58 ms per sentence); password, card and code fields are blacked out and never read, and it asks before the first screenshot leaves
- Safety brakes in code: paying waits for your "yes, pay," a message to three people waits for one yes, anything you did not mention is announced for three seconds, and pressing Esc twice stops everything in under 50 ms; touching the mouse or keyboard also stops it
- Speed: one Rust program (~44 MB), no server, no open port; simple click and scroll commands happen without even calling a model
- Model flexibility: Claude gives the full feature set; ChatGPT/Codex, Ollama, LM Studio, vLLM and API-key routes (OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek) are also supported
- MIT license and self-updating; the `doctor` command says what is missing when something does not work

## Cons
- Very young: created December 22, 2026, v0.5.6 on December 27 — 202 stars in five days is good, but upkeep rests on 4 contributors (mostly one core person) and maturity is unproven
- Voice only: there is no typing box in the Mac app, so you must speak your commands; the Windows/Linux preview is the opposite — terminal typing only, no voice yet
- Full features need a paid Claude plan: with another model you hold a key while talking and long requests get no on-screen list; the README admits how well other models are measured is still open
- Own test's error rate: 27 of 30 spoken tasks done right; unlike Skydive it does not watch games or video as live video, and movement is seen only when it looks again
- It listens to the room: it cannot tell one voice from another, so you must mute it (Control pressed twice) while others talk; what they say can also be transcribed and sent to the model
- Apple silicon + macOS 14+ required, plus a 481 MB speech-model download; Gatekeeper warnings must be bypassed, and on macOS 27.3+ you may need "Override System Protections"

## Repo health
- **Data as of 2026-12-27:** Stars: **202** · Forks: **13** · Open issues: **13** · Last commit: [2026-12-27](https://github.com/manurueda/dardo/commit/a2702740aab67bf22d066c8e18c324ee108622c3) · Latest release: [v0.5.6](https://github.com/manurueda/dardo/releases/tag/v0.5.6) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/manurueda/dardo)
- Assessment (2026-12-27): **active** — created December 22, v0.5.6 released on December 27 alongside a new commit; the tempo is high but the project is five days old and 13 open issues have already piled up.

## Best practices
- **Scenario:** First try, building trust → **How to use:** Give it a single reversible step ("open Notes, scroll down"); learn the Esc-twice brake first, and know that paying and messaging always wait for your yes
- **Scenario:** Paying and group messages → **How to use:** Name the amount instead of a vague "pay the bill"; Dardo announces the price and waits for "yes, pay" — take the time to find your card instead of approving in a hurry
- **Scenario:** Working in a busy room → **How to use:** Press Control twice to mute while others talk; return within half an hour and it still knows the context, so another voice in the room will not become a command
- **Scenario:** No Claude, or a tight plan limit → **How to use:** Pick another route in `~/.config/dardo/config.toml` (for example `provider = "chatgpt:default"`) and leave `live_provider = "off"`; get used to holding a key while you talk and do not expect the long-request list
- **Scenario:** Telling a setup problem from a breakage → **How to use:** When startup fails, read `/Applications/Dardo.app/Contents/MacOS/Dardo doctor`; it names the missing file or permission faster than hunting by hand

## Alternatives
- **OpenAI Skydive** — if you want the official signed experience watching the whole screen as live video, games included; trade-off is a heavy monthly fee and ChatGPT Pro only
- **Freefall** — if you want the Mac-first open engine Dardo grew from; Dardo rewrote its shape and most safety rules, so connecting your own plan is tidier in Dardo
- **Opensky** — if you need macOS/Linux/Windows together and typing commands as well as speaking; do not expect Dardo's Mac voice flow
- **DeskDive / Glide** — if the fastest click from a terminal is enough for small jobs; Glide is quicker where no model is needed (0.03 s vs 0.3 s in their own measurement), but long spoken chains are Dardo's ground

## Verdict summary
- ✅ **Use:** If you have an Apple silicon Mac and a Claude (or ChatGPT) plan you already pay for, want a full day of voice-driven screen work with no credit meter, and require payment to pass only on your own yes.
- ❌ **Skip:** If you prefer typing commands (there is no typing in the Mac app); if you need continuous watching of games or video; if you have no paid plan and want the full feature set; or if you would run this five-day, single-core project on a critical machine.
