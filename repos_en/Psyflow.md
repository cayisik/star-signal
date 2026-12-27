# Psyflow — zero-trust dictation for Mac that runs on-device at cloud-grade accuracy in ~130 ms, free and open source

**Repo:** https://github.com/sai-vmax/Psyflow · **Language:** Swift · **License:** GPL-3.0

## What does it do?
Psyflow is an open-source Mac dictation app (dictation — speech-to-text) you hold a key for and talk; speech recognition and cleanup both run on your Mac's Neural Engine, so your voice and text never leave the device. There is no account, server or API key, and no free/paid tier split. It switches modes per app (email, chat, notes, code), drops fillers and false starts, resolves spoken corrections ("Monday at 6, no, 9:30"), and formats numbers the way you would type them.

## Use cases
- Sensitive dictation: health, finance, legal and defense work dictated without sending patient/client matter to the cloud
- Everyday messaging: per-app modes with automatic cleanup and spoken self-corrections in email, Slack and messages
- Personal dictionary and snippets: one-time name/jargon fixes and short phrases expanded into full templates
- Offline work: after a one-time model download it dictates with the network off, on a plane or on a closed network
- Switching over: importing dictionary, corrections and snippets from Superwhisper, Wispr Flow, VoiceInk or Handy during setup
- Voice-rewrite of selected text: select text, dictate an instruction like "make this friendlier," and it rewrites in place

## Pros
- Real on-device privacy: audio, text and dictionary never leave your Mac; no account or server, works with the network off, and every connection is listed in PRIVACY.md
- Verifiable builds: every release ships with a GitHub Actions signed attestation tying the download to its exact source commit plus a software bill of materials; CodeQL and OpenSSF Scorecard check every change
- Measured accuracy and speed: 3.93% word error rate across 6,485 public clips — below OpenAI (4.23%), Deepgram (5.21%) and Apple's SpeechAnalyzer (4.75%) — at ~130 ms per clip, about 4× faster than the cloud
- Cleanup depth: filler removal, false-start and self-correction handling, number formatting ("fifteen million dollars" → $15 million), and per-app modes that learn your style
- Free without limits: no word caps, trials or Pro locks, and the GPL code keeps it that way
- Easy switching: import from four rivals, types into the focused field (copies to the clipboard only when none is focused), searchable history, and voice undo for AI edits (⌃⌥Z)

## Cons
- Very new and narrow platform: created December 18, 2026, 2 contributors, v1.0.8 (December 20); Apple silicon (M1+) and macOS 14+ only — no Intel Mac, Windows, Linux, iPhone or Android
- Not notarized: first launch needs a click through System Settings ("Open Anyway") because notarization requires a paid developer account; this can block managed enterprise installs
- Language and hardware limits: the speech model covers 14 languages only; ~1 GB for the speech model plus 2–20 GB optional AI cleanup model, with 16 GB RAM recommended ("8 GB works")
- Self-run benchmarks: all numbers come from the author's own run; Wispr Flow could only be tested on 105 clips because its free plan capped it and it has no file API — no independent verification yet
- Uncertified compliance claims: no HIPAA, SOC 2, FedRAMP or similar certification (the README says so plainly); Bluetooth headset mics are discouraged because macOS drops them to low-quality call mode
- GPL-3.0 copyleft: embedding it in a closed-source product forces the derivative open — a blocker if you wanted a library-style component

## Repo health
- **Data as of 2026-12-27:** Stars: **105** · Forks: **10** · Open issues: **1** · Last commit: [2026-12-20](https://github.com/sai-vmax/Psyflow/commit/dd4e936bee08ccca3ba8bb69bbbf08e82ba16eed) · Latest release: [v1.0.8](https://github.com/sai-vmax/Psyflow/releases/tag/v1.0.8) (2026-12-20) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/sai-vmax/Psyflow)
- Assessment (2026-12-27): **active but very young** — created December 18 with v1.0.8 released; a push landed December 25 but the last commit is December 20, so the tempo rests on 2 people.

## Best practices
- **Scenario:** Verifying the privacy claim → **How to use:** Turn off Wi-Fi or block Psyflow in LuLu/Little Snitch and dictate, then watch connections live with `nettop -p $(pgrep -x psyFlow)` — if it keeps working, the on-device setup is real
- **Scenario:** Secure mode for regulated work → **How to use:** Turn on secure mode to keep no recording, never use the clipboard or server, and load only US/allied-country models; IT can lock it on with a configuration profile (MDM)
- **Scenario:** Maximizing accuracy → **How to use:** Avoid Bluetooth headsets; use the Mac's own mic or a DJI Mic / USB condenser mic in a quiet room, and teach names through the personal dictionary
- **Scenario:** Safe install → **How to use:** Verify the download with `gh attestation verify Psyflow-X.Y.Z.zip -R sai-vmax/Psyflow`; at first launch click "Open Anyway" in System Settings only — never bypass Gatekeeper by stripping the quarantine flag
- **Scenario:** Choosing cleanup level → **How to use:** Keep cleanup at None/Light for legal or financial text; a safety check rejects AI rewrites that change a spoken number or time, but always proofread the final text

## Alternatives
- **Wispr Flow** — if you also need Windows/iPhone/Android and team plans; cloud-based, Pro about $15/month with a capped free tier
- **Superwhisper** — if you want cloud models and bring-your-own-key options on Mac; Pro features are locked and cloud modes send audio off-device
- **Handy** — if the leanest free, open (MIT), on-device dictation is enough; it lacks Psyflow's per-app modes, spoken corrections and stats
- **OpenAI Whisper / ElevenLabs Scribe** — if you need file transcription and broad language coverage rather than live dictation; both trade cloud cost and privacy

## Verdict summary
- ✅ **Use:** If you are on a Mac (M1+, macOS 14+) and want free, on-device, cloud-free dictation where sensitive text never leaves your machine — and you accept the one-time "Open Anyway" step.
- ❌ **Skip:** If you need dictation on Windows/Linux/Intel Mac/iPhone, more than 14 languages, a certified (HIPAA/SOC 2) vendor, or a component you can embed into a closed-source product under GPL-3.0.
