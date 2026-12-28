# android-ad-cleaner — Rootless ADB automation tool that disables system ads on Chinese Android phones (肉呆去广告)

**Repo:** https://github.com/rddmwmddr/android-ad-cleaner · **Language:** Python · **License:** MIT

## What does it do?
Disables system ads, search/negative-screen recommendations, news feeds, and marketing notifications by toggling settings one by one on Chinese-market Android phones such as Xiaomi (HyperOS), OPPO/OnePlus/realme (ColorOS), vivo/iQOO (OriginOS), Honor (MagicOS), Huawei (HarmonyOS), Meizu, and Samsung. Requires no root, bootloader unlock, or ROM flashing; it navigates device settings screens via ADB + uiautomator2 and applies "recipe" files written for each model and OS version. It offers five usage paths: a Mac/Windows desktop client, an Android 11+ on-device app, `AGENTS.md` instructions for an AI agent, and manual checklists. UI, docs, and issue reports are in Chinese.

## Use cases
- Batch-disabling ads, "hot search," and recommendation feeds on Chinese-edition HyperOS / ColorOS / OriginOS / MagicOS phones
- Suspending system ad components (`com.opos.ads`, `com.miui.systemAdSolution`, etc.) with `pm suspend` without permanently deleting them
- Turning off per-app marketing notification channels while preserving order/shipping/update notifications
- Detecting and disabling the quickapp framework
- Applying steps manually with ready-made doc checklists or writing a new model recipe on unsupported devices
- Delegating the task "turn off ads on this phone" to an AI coding agent (Claude Code, Codex, etc.)

## Pros
- Rootless and reversible: doesn't delete apps, doesn't touch the system partition, and includes commands and docs to restore settings
- Broad real-device coverage: verified recipes for dozens of models/versions plus a `recipes/verified.toml` registry; transparently documents which steps were actually tested
- Mature engineering: pytest regression tests, CI, mutation tests, release notes, and detailed troubleshooting docs
- Five distinct usage paths: CLI, Mac/Windows GUI, on-device APK, copy-paste chat AI prompt, and AI agent protocol
- Selectively disables notification channels by service/marketing distinction instead of "turn off all," reducing the risk of losing shipping or weather alerts
- MIT license; code and recipes are fully open, and you can contribute a recipe for your own model

## Cons
- Chinese-only: UI, docs, issue templates, and menu text in recipes are in Chinese; hard to use for non-Chinese speakers
- Focused on mainland China ROMs: recipes fail to match on Global/EU ROMs and different UI languages (e.g., no recipe for Redmi Note 13 with Russian UI)
- Brittle automation: each recipe is tied to a specific model + OS version; when system or app updates alter settings menus, steps fail and ongoing recipe maintenance is needed
- User bug reports: mobile hotspot instability reported after some operations (#270); backing up before every change is mandatory
- Development appears stalled: no commits on the main branch since November 24, 2026, with 273 open issues/PRs piled up; an "abandoned?" issue (#1613) was opened in late December
- Upgrade/distribution friction: extra hurdles like Windows SmartScreen warnings and the Gitee portable build not overwriting older versions; each brand requires setting up USB debugging or wireless debugging

## Repo health
- **Data as of 2026-12-22:** Stars: **9,905** · Forks: **824** · Open issues/PRs: **273** · Last commit: **2026-11-24** · Latest release: **v0.4.5** (2026-11-18) · Last push: 2026-12-12 · Archived: no
- Assessment (2026-12-22): **active** — last push 12 December 2026 (2026-12-12), last commit 24 November 2026 (2026-11-24), inside the 30-day threshold; latest release stayed at v0.4.5 on 18 November 2026 and 273 open issues/PRs show the maintenance load.

## Best practices
- **Backup first, change second:** Run the `backup` step without skipping it; if trouble hits, use the rollback commands and setting lists in `docs/05-还原.md`. Verify hotspot and core app notifications before and after changes.
- **Read-only discovery:** On the first pass, run only `check` and `devices` to verify an exact device-model match in `recipes/`; if the OS version doesn't match, proceed knowing the recipe will run partially in "safe mode."
- **Give the protocol if using an AI agent:** Have the agent clone the repo and read `AGENTS.md`; require it to state what it will change before each step and wait for your approval. Prebuilt prompts are also under `prompts/`.
- **Unsupported model:** Instead of trying an existing recipe, follow the brand checklist under `docs/清单/` manually; for a permanent fix, write a recipe with `docs/04-给新机型写脚本.md` and submit a PR.
- **After a system update:** Run `check` first to read current state; recipe steps may be silently skipped, so read back and verify critical settings (ad tracking, notification channels).

## Alternatives
- **Universal Android Debloater Next Generation (UAD-ng)** — if you want to remove/disable bloatware system packages via rootless ADB; however, it won't find Chinese ROM settings-menu ad toggles for you
- **Canta / Shizuku-based debloat apps** — if disabling packages directly on the phone without a PC is enough; provides no ad-toggle or notification-channel recipes
- **Manual checklists inside the repo (`docs/清单/`)** — if you don't trust automation and want to inspect/approve every setting yourself
- **Manual ADB commands** — if you only need to turn off a few specific settings; zero maintenance or recipe dependency
- **Official brand settings / "disable ad recommendations" options** — not worth installing a tool for a few taps on a single device

## Verdict summary
- ✅ **Use:** You have a Chinese-edition Xiaomi/OPPO/vivo/Honor etc. phone and your model has a verified entry in the recipe list; you want to batch-disable system ads and marketing notifications reversibly without rooting; and Chinese docs/UI aren't a barrier for you.
- ❌ **Skip:** You're running a Global/EU ROM or a non-Chinese UI; you don't want to take risks on a critical device (work phone, banking/2FA); you need regular maintenance, fast bug fixes, and a low issue backlog; or you can't read Chinese and won't be able to run the automation on your own.
