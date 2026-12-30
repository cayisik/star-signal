# scarlet — an open-source AI video editor that cuts by conversation and lets you review every change against the original

**Repo:** https://github.com/Forward-Future/scarlet · **Language:** TypeScript · **License:** MIT

## What does it do?
Scarlet is a Tauri 2 desktop AI video editor for macOS, Windows and Ubuntu (Rust shell plus a Node/SQLite engine and FFmpeg): drop in raw footage, describe the edit in text or by dictation (or pick an editing skill with `/`), and the agent cuts false starts, retakes, fillers and dead air. You review each change against the original on a red review bar — Keep, Revise or Reject — then export MP4, captions (SRT/VTT), or a timeline handoff for DaVinci Resolve, Final Cut Pro or Premiere. In the flagship example, ~52 minutes of raw recording becomes a 23m43s cut via `/matt-talking-head`; the agent proposes the cut, Scarlet renders it, and you make the creative calls.

## Use cases
- Talking-head, podcast and lecture editing: `/dialogue-pass` cuts retakes, false starts, fillers and dead air while preserving the speaker's pace
- Searching the transcript and intervening on a single word: find a phrase, compare both takes, mark a passage and request a change to just those words
- Automatic picture-in-picture/B-roll placement: moving the speaker out of a corner when a diagram arrives, flagging graphic/logo collisions for review, generated captions and motion graphics
- Ready-made workflows: `/tutorial`, `/podcast`, `/product-demo`, `/vlog`, `/short` (vertical Shorts), `/clips` (15–90-second clips), and color conversion (S-Log/Apple Log/HLG)
- NLE handoff: FCPXML for Resolve/FCP, Premiere XML/OTIO handoff folders, and processed audio as separate aligned WAV files
- Parallel and remote work: several revisions at once, projects opened from a linked computer over Tailscale, and headless server/CLI automation

## Pros
- Review-first design: the cut 8.1 seconds show as a red band, `\` toggles Before/After, Keep/Revise/Reject per change; "Needs review" collects judgment calls, and the final check looks for clipped/repeated words and framing jumps — and says when it could not verify playback, a strong honesty layer against blind agent cuts
- Originals untouched: changes are reversible, each edit has its own conversation, linked changes (graphic plus camera move) are kept or rejected together, and undo covers both trims and review decisions
- Skills in Markdown: ready-made editing recipes like `/talking-head` compose with each other, "learnings" only change a skill once you approve them, and preferences travel in a shareable `.scarlet-kit` — your taste becomes rules the agents carry
- Model flexibility: sign in with your own Claude Code, Codex or Gemini plan, or run OpenCode without Claude Code; Ollama/LM Studio for local models, OpenRouter and custom Anthropic-compatible endpoints too — hearing, vision and image-generation helper models are assigned separately
- End-to-end pipeline: multi-camera sync (lip-sync), local Whisper transcription with English/Spanish word-timing refinement, audio cleanup and ducking, captions, 16:9/1:1/4:5/9:16 mixes, H.264 copy without re-encoding on Apple silicon, and YouTube upload defaulting to Private with generated chapters
- Mature engineering surroundings: a ~3,400-file repo with SECURITY/CONTRIBUTING/evals documentation, daily releases (v0.1.1687), 2,237 stars and 259 forks; an MCP server (`scarlet-engine mcp`) and headless engine open it to external clients too

## Cons
- Early and fast: created November 13, 2026 (~7 weeks ago), the README calls it "active early development"; multiple build-numbered releases a day (1682→1687 on December 29 alone) mean interface surprises and bug risk
- The tempo rests on one person: the overwhelming share of contributions is one developer (mberman84, 5,033; the next is 183) — this is Matthew Berman's Forward Future project, with a high bus factor
- The cost is running the agent: the model that edits is yours — Claude/Codex/Gemini plan limits or API charges, ElevenLabs credits for narration and image generation with Gemini — usage estimates use standard API rates, but plan quotas are real
- Telemetry on by default: packaged releases send anonymous usage, review decisions and task/export outcomes to PostHog (media, transcripts and prompts excluded, per the docs) — opt out under Settings → About or with `SCARLET_TELEMETRY_ENABLED=false`, easy to forget with sensitive footage
- Privacy depends on your choices: connected model providers receive the context the task needs (prompts, scripts, transcript excerpts, audio, video, reference frames); Google Drive files you pick are read and downloaded; approving a linked computer lets it open and edit your projects
- Install and scale weight: building from source pins Node 22/24, pnpm 12.16.1, Rust/Tauri prerequisites and build steps for FFmpeg, headless Chrome and Whisper (packaged downloads ease this); FFmpeg rendering by default and 4K exports (an estimated ~1.7 GB for the 23m43s example) cost disk and time
- Language and maturity limits: local Whisper word timing is refined only for English and Spanish; the README says nothing about Turkish, so test cut points on a short section first for Turkish recordings; project tabs/grid and learn-from-video are alpha, and with "Checking with you" set to Less, routine checks for verified visuals are skipped (unclear sources or rights are still flagged)

## Repo health
- **Data as of 2026-12-30:** Stars: **2,237** · Forks: **259** · Open issues: **4** · Open PRs: **3** · Last commit: [2026-12-29](https://github.com/Forward-Future/scarlet/commit/ad4c09c7b4b3483d0478605eba91e735ec194cbd) · Latest release: [v0.1.1687](https://github.com/Forward-Future/scarlet/releases/tag/v0.1.1687) (2026-12-29, 8 assets) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/Forward-Future/scarlet)
- Assessment (2026-12-30): **active, very fast but early** — created November 13 and already at build release 1,687 in seven weeks, with six releases on December 29 alone; development rests on one dominant maintainer's tempo.

## Best practices
- **Scenario:** First try → **How to use:** Start with "Try a sample project" — four cuts of a 44-second NASA clip with no sign-in — then run `/dialogue-pass` on your own raw footage and check every cut on the review bar with Before/After
- **Scenario:** Balancing judgment calls → **How to use:** Keep Checking with you at Balanced for important work; drop to Less for routine cleanup so only flagged cuts need review, and raise it to More when every graphic and source check matters
- **Scenario:** Models and cost → **How to use:** Sign in with your existing Claude/Codex/Gemini plan, assign hearing and vision helpers deliberately, trial Ollama/LM Studio on a short clip before trusting it with sensitive footage, and turn telemetry off under Settings → About
- **Scenario:** Teaching it your style → **How to use:** Enable the skill for your format (such as `/talking-head`; Matthew Berman's own `/matt-talking-head` is off by default and is turned on under Settings → Skills) and adapt it to your videos; learnings only change a skill after you approve them, and a `.scarlet-kit` file carries skills, styles and transitions to another machine
- **Scenario:** Publishing or handoff → **How to use:** Check the export size estimate first and leave YouTube uploads at Private; if final color and finishing happen in a professional NLE, hand off the FCPXML/OTIO folder with the processed-audio WAVs

## Alternatives
- **DaVinci Resolve / Final Cut / Premiere** — if color, effects and frame-level cutting are the main job and you want full manual control; Scarlet hands its timeline to these instead of replacing them
- **Descript** — if you want the classic cloud, delete-the-text-to-cut workflow (direct transcript editing is feature request #1787 in Scarlet); trade-off is your files in the cloud
- **CapCut** — if you want fast template/caption-driven vertical content with an easy cloud flow; trade-off is no agent-driven cut-and-review loop
- **claude-video-vision** — if you want to watch and ask questions rather than cut and publish

## Verdict summary
- ✅ **Use:** If you want conversational retake/filler/dead-air cuts on talking-head, podcast or lecture footage, with every change reviewed against the original before it sticks, on your own model plan.
- ❌ **Skip:** If cinematic editing and color are your main job (hand off to an NLE), if you have no model/API account and will not set up a local model through Ollama/LM Studio (which is also the way to keep footage off cloud models), if Turkish-heavy content makes word timing critical, or if you cannot absorb an early release changing several times a day.
