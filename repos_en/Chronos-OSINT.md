# Chronos-OSINT — Local tool that dates a recording by matching electrical hum and light flicker to historical power-grid records (ENF forensics)

**Repo:** https://github.com/Toolbloxindex/Chronos-OSINT · **Language:** Python · **License:** MIT

## What does it do?
Chronos estimates when an audio or video recording began by matching the electrical hum (mains hum — the tiny wobble of grid frequency around 50/60 Hz) and light flicker in the recording against historical power-grid measurements. The analysis runs entirely on your own computer through a local service (127.0.0.1:8787); no cloud API is needed. The starter archive ships four months of measurements (Ireland July 2015, Great Britain March 2018 and March 2025, continental Europe May 2019), and you can build a larger archive from public data.

## Use cases
- Dating recordings by ENF (Electric Network Frequency — the grid-frequency fingerprint): find the hum in 2-3 uninterrupted minutes of original audio and match it to the historical record
- Dating silent video: estimate the time from light flickering on a wall in muted camera footage (example clip: 8 May 2019, 18:05:05 UTC)
- Checking a conversation recording: match the first three minutes of a pub conversation and see whether it agrees with the contributor's date (example: 12 March 2018, 12:48:53 UTC)
- Forensic and OSINT triage (OSINT — open-source intelligence): see which region and month an undated clip fits, exporting HTML, CSV or diagnostic JSON as a report
- The companion "where" question: Chronos says when; its sibling RouteKey recovers where, from road geometry

## Pros
- Runs locally, recordings stay put: the browser sends the recording to a local service, and the matcher receives no file path, creation date or location tags — no cloud needed
- Honest success rates: 120 seconds of audio landed 73 of 88 recordings within 5 seconds, versus 31 of 88 at 60 seconds — short clips make it withhold a time (decline to date) rather than guess
- Two evidence paths: hum in audio and flicker in silent video carry the same grid trace, so a date can come out of a muted clip as well
- Reports that show rivals: matched curves and competing candidates stay on screen, and "Save report" exports printable HTML, a CSV comparison and diagnostic JSON
- Expandable archive: you can add your own region and month from public data, and the Coverage screen lets you check for a missing reference before trusting a plausible wrong date
- MIT license, 35 forks and a v2.0.0 release; examples and reference measurements are bundled, so it runs offline

## Cons
- A missing reference can invent a date: with no measurement for that region and month it can produce a plausible wrong answer — the README warns about this, so the Coverage check is mandatory
- Short and ordinary recordings are hard: under half of 15-second phone excerpts were recovered, and it withheld a timestamp for all 33 public iPhone videos in two groups; crowd noise cuts accuracy sharply (55 of 88 at two minutes, 35 of 88 when the crowd is 6 dB louder)
- Cuts and trimming shift the result: recorder drift, local grid variation, trimming or replaced audio can move the estimate by seconds or more, and a match cannot establish authenticity
- Tested ground is macOS only: Python 3.11+, FFmpeg/ffprobe on the path, and the documented `brew install python ffmpeg pkg-config` route; other systems are on you
- Very young, two contributors: created December 20, 2026, with v2.0.0 the same day; 0 open issues is nice, but upkeep rests on one person (Tomás Correia)
- Reference data keeps its own terms: the code is MIT, but the measurement datasets retain their source terms (SOURCES.md), which matters if you republish the data

## Repo health
- **Data as of 2026-12-27:** Stars: **318** · Forks: **35** · Open issues: **0** · Last commit: [2026-12-24](https://github.com/Toolbloxindex/Chronos-OSINT/commit/8b885dfe533d0b7783040bcc86950f0ec65b1b87) · Latest release: [v2.0.0](https://github.com/Toolbloxindex/Chronos-OSINT/releases/tag/v2.0.0) (2026-12-20) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/Toolbloxindex/Chronos-OSINT)
- Assessment (2026-12-27): **maintained** — created December 20 with v2.0.0 released the same day; last push December 24 (three days ago) with 0 open issues, calm but still single-person fragile.

## Best practices
- **Scenario:** Dating your own recording → **How to use:** Check the region and month on the Coverage screen first; if the reference is missing, build the archive before analysing, or you will get a plausible wrong date
- **Scenario:** Getting the most accurate result → **How to use:** Pick 2-3 uninterrupted minutes with original sound and steady electric light; use Custom excerpt instead of Auto when the file has cuts
- **Scenario:** Defending the result in a report → **How to use:** Inspect the curves and competing matches on screen and keep the HTML/CSV/JSON from Save report; never present a rejected candidate as the date
- **Scenario:** Learning with the examples first → **How to use:** Run `./chronos --example film --data examples/mini.grid` and `--example pub`; in the wall-light example, notice the roughly 15-second offset from the camera filename time
- **Scenario:** Not forcing a short noisy clip → **How to use:** Do not trust 15-30 second clips or heavy crowd noise; if Chronos withholds a time, report it as undatable instead of demanding a date

## Alternatives
- **RouteKey (the sibling tool)** — if you need where a GPS-free driving video was filmed, from OpenStreetMap road geometry; Chronos recovers when, RouteKey recovers where, and together they give the full OSINT picture
- **Manual spectrogram (frequency-graph) work in Audacity** — if you want to see the hum with your own eyes; slow and tiring, but exactly which trace matched which record stays fully in your hands
- **Commercial forensic audio tools** — if you need a chain of custody (the tracked record of evidence) and vendor support; trade Chronos's free local running for paid, closed tools
- **Metadata and camera-log inspection** — if the recording's own timestamp tags are trustworthy; Chronos deliberately ignores them, because it exists to catch recordings whose tags were changed

## Verdict summary
- ✅ **Use:** If you want to estimate when an uninterrupted 2-3 minute recording with original sound or steady light began, keeping the recording on your computer and knowing the success rates in advance.
- ❌ **Skip:** If your clip is 15-30 seconds, crowd-noisy or ordinary phone footage; if your region and month have no reference archive; if you would treat a match as proof of authenticity; or if you expect a painless install off macOS.
