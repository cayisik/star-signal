# lumos-ar — A Quest 3 demo for moving light between lamps with hand gestures

**Repo:** https://github.com/ardov/lumos-ar · **Language:** C++ · **License:** MIT

## What does it do?
Lumos AR overlays lamp markers on a view of your room. Pull light from one lamp into your palm and send it to another. The demo uses three simulated lamps.

## Use cases
- Try color selection with hand tracking.
- Attach virtual controls to fixed points in a room.
- Prototype a gesture interface for home automation.

## Pros
- Simulated lights work offline.
- The headset stores lamp positions locally.
- Tests cover delayed and missing device replies.

## Cons
- The integration driving the real lamps in the video is absent.
- Requires a Quest 3, developer mode and Android build tools.
- Simulated lamp colors and power states reset on restart.

## Repo health
- **Data as of 2026-12-28:** Stars: **320** · Forks: **24** · Open issues/PRs: **0** · Last commit: [2026-12-14](https://github.com/ardov/lumos-ar/commit/bbd3f9a45a24abc51ee496de8cd3170dfba9a055) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/ardov/lumos-ar)
- Assessment (2026-12-28): No published release yet. This is a prototype built from source.

## Best practices
- **Scenario:** First trial → **How to use:** Place two markers and transfer light in both directions.
- **Scenario:** Integration → **How to use:** Read one lamp through the provider interface and compare it with the physical state.

## Alternatives
- **Home Assistant** — for dashboard control of real lights.
- **Unity XR Interaction Toolkit** — for building other hand interactions.

## Verdict summary
- ✅ **Use:** If you design spatial interactions on Quest 3.
- ❌ **Skip:** If you expect immediate control of your home lighting.
