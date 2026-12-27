# voice-disco-codex — a local music studio where you build a disco track by speaking directions, humming and singing, powered by Codex

**Repo:** https://github.com/jamdesignlab/voice-disco-codex · **Language:** JavaScript · **License:** MIT

## What does it do?
Voice Disco · Codex edition is a local music studio that starts from an empty score: you build a disco track by speaking directions, humming a melody and singing a vocal take, an independent open-source project inspired by the Google team's Voice Disco demo. The browser takes the microphone through an AudioWorklet, a local worker tracks pitch and turns a monophonic hum into notes, and spoken directions go through the local Node server to your signed-in Codex CLI, which turns them into a validated score-edit program. The browser plays the score on a sixteenth-note clock and drives a reactive 3D projection from the playing score itself; all sounds ship in the package, with no npm install or API key required.

## Use cases
- Building a track live by voice: "Start with disco chords" to bring in chords, swap organ/bass/piano tones by voice, add arp and tambourine
- Leads from humming: **H** records a single local take; the pitch panel shows live note, duration and frequency, quantized after the phrase ends
- Vocal takes: **V** records one take with pitch/color shift (Higher) and coda treatment; WAV export from the mixer
- Typed directions: the keyboard button or **/** sends natural language to Codex, and works with the microphone off
- Editing the score by hand: **C** opens local score commands (`progression Dm7 Dm7 Fmaj7 G`, `grid bass ...`) — a program that cannot run shell commands or JavaScript, only validated edits
- Recording and packing: `npm run record:live` for a live performance capture, `npm run pack:local` for a portable zip; mixer tempo, mute and solo control

## Pros
- Local and instant: sounds ship in the package, no build step or API key; Node 22.22+ and a desktop Chrome suffice, and the server listens only on localhost
- Two-layer safety: speech-classified phrases go to Codex, but the preview is checked against a validated score program and corrected or undone if needed; tools are disabled for both models
- A privacy option: **H/V** local takes work without Codex, takes stay in tab memory, and no microphone input is saved on the server; turning continuous listening off ends the leak risk
- A rich but safe grammar: score programs allow 16/32/64-step patterns and tone changes, but an edit cannot execute shell or JS — only a validated score program is applied
- Visual feedback: the WebGL 2 tunnel is driven separately by chords, bass, melody and percussion, with a simpler 2D fallback renderer; the four output meters come from the playing parts
- Open license and tests: MIT code, CC0 instrument recordings; `npm test` runs offline and `npm run doctor` checks sound bank, signed-in Codex and available input modes

## Cons
- Very new and single-contributor: created 22 December 2026, v1.0.0 and the last commit the same day; 1 contributor, 237 forks but 0 open issues — an unproven maintenance record resting on one person
- A Codex account is required for natural language: a signed-in Codex CLI with app-server, isolated tools and Fast/Ultrafast access; the test account used GPT-6.3 Astra audio input and a GPT-6.2 Sol Ultrafast writer — without the right plan the directions do not run
- Usage cost is yours to plan: a spoken direction usually uses two short Codex turns, a typed one turn; Fast/Ultrafast can burn allowance faster, and while the server checks model/tier first, the budget is yours
- Privacy risk: continuous listening can send nearby sounds and music classified as speech to your Codex account; turn it off before private conversations
- Detection limits: a long cue or overlapping voices can confuse the pitch detector, and the Higher shift can sound artificial and shift some of the band with the singer on mixed inputs
- Narrow platform: Node 22.22+, a current desktop Chrome, headphones recommended; mobile/tablet and Safari/Firefox paths are undocumented, and only Codex is implemented (Claude/Gemini adapters are illustrative)

## Repo health
- **Data as of 2026-12-27:** Stars: **251** · Forks: **237** · Open issues: **0** · Last commit: [2026-12-22](https://github.com/jamdesignlab/voice-disco-codex/commit/9e168403669bbb5034f8d8e3866c2f3e7f3362e2) · Latest release: [v1.0.0](https://github.com/jamdesignlab/voice-disco-codex/releases/tag/v1.0.0) (2026-12-22) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/jamdesignlab/voice-disco-codex)
- Assessment (2026-12-27): **active** — opened 22 December with v1.0.0 released the same day; one contributor and no commit for five days makes maturity too early to judge.

## Best practices
- **Scenario:** Verifying the setup in two minutes → **How to use:** Run `npm run doctor` for the sound bank, signed-in Codex and available audio modes; `npm test` stays offline, `npm run check:codex` sends one real typed cue
- **Scenario:** Building a track live → **How to use:** Start from the empty score at D minor, 122 BPM, say "play chords," then add bass, arp and tambourine step by step; the tunnel and meters follow the score
- **Scenario:** A hummed lead → **How to use:** With microphone permission and headphones ready, press **H**, leave a short silence, then hum the phrase; watch the pitch panel and wait for post-phrase quantization
- **Scenario:** Privacy → **How to use:** Turn continuous listening off around private conversation; use the local **H/V** takes when a recording must stay entirely on your computer
- **Scenario:** Exporting → **How to use:** Before reloading the page, use **Save WAV** in the mixer to render one loop as 48 kHz stereo; a recorded vocal is included if playing, spoken directions are not captured

## Alternatives
- **Google's original Voice Disco demo** — if you want the official example of the same performance flow; it is not an independent project and you cannot make your own arrangement there
- **Ableton Live with your own voice-control setup** — if you want a professional DAW with multi-track recording; there is no Codex score editing or reactive visuals
- **Generative music services such as Suno/Udio** — if producing a full track from text is enough; there is no live microphone input, hand-edited score or local offline play
- **A local DAW (Reaper) with a MIDI keyboard** — if you can play an instrument and want full control; there is no spoken direction or hum-to-notes conversion

## Verdict summary
- ✅ **Use:** If you are on a desktop with Chrome and a signed-in Codex CLI and want to build a disco track live by speaking, humming and singing — keeping private takes local.
- ❌ **Skip:** If you have no Codex account/plan or no Fast/Ultrafast access; must run on mobile or outside Chrome; or cannot accept nearby sounds going to your account while continuous listening is on.
