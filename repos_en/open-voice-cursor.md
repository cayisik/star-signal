# open-voice-cursor — voice control for the Mac mouse and keyboard

**Repo:** https://github.com/voice-cursor/open-voice-cursor · **Language:** Swift · **License:** MIT

## What does it do?
Open Voice Cursor is a menu bar app that operates your Mac by voice or text. While you speak, it looks at a screenshot, then clicks, types, drags and scrolls. Apps need no plug-ins. You can also ask what Claude Code, Codex and Orca sessions are doing and give them new work. It uses your own API key or a local model.

First launch asks for three steps: connect a model, choose what turns speech into text, and allow Screen Recording and Accessibility. A small cloud named Viki then appears at the top right. The clear first part of a sentence runs while you still speak. This feels quick, but in "open the file, but do not delete it" the later warning may arrive too late.

Version 0.3.0 also added coding agents. Ask by voice what Codex, Claude Code and Orca sessions are doing, and give them work. The app can therefore direct other agents as well as the mouse.

## Use cases
- Dictate a draft into a document.
- Have a long page scrolled and summarized.
- Move between apps hands-free.
- Hear what coding agents are doing.
- Scroll a recipe and hear its next step while cooking.
- Move between windows by voice at a desk with several displays.
- Measure what one request costs with different models.

## Pros
- **It tries every app:** it uses the screen, mouse and keyboard directly.
- **No middle server:** no account or telemetry; requests go to your chosen provider.
- **A record of actions:** it shows the image, commands and estimated cost.
- **Easy to stop:** Esc pauses it and you can correct it by voice; the license is MIT.
- **The software stays small:** it is written in Swift with no third-party packages. Checking an app that sees your screen is easier without dozens of dependencies.
- **A model is tested first:** it must read a test picture before use, reducing the chance of connecting one that cannot see images.
- **Weak spots are labelled:** a table says which providers are experimental and admits that local models for a 24 GB Mac managed only the simplest tasks.
- **It can read long pages:** it scrolls, takes notes and shows a summary, so you need not paste a document in parts.

## Cons
- **It does not ask before sending or deleting:** approval was deliberately removed; bringing it back as an option is discussed in [#15](https://github.com/voice-cursor/open-voice-cursor/issues/15).
- **It starts before the sentence ends:** a misunderstood opening could become an irreversible action.
- **Most models are experimental:** relying on any beyond OpenAI and Anthropic is discouraged, and local models managed only simple jobs.
- **Screenshots go to the provider;** check your chosen speech service separately.
- **Apple silicon and macOS 14+ only.** Turkish is not listed among voice languages.
- **The comparison video is not a race:** the developer says the rival showed a slow connection warning. Do not draw a speed difference from it.
- **Three spoken languages are named:** English, Chinese and Spanish. People using another language should test speech with their own sentences first.
- **An agent chain can enlarge an error:** a misheard sentence may become a task for a coding agent, changing files rather than only making a wrong click.
- **There is no Windows version:** it is only an open request (#16), so mixed teams cannot share the tool.

## Repo health
- **Data as of 2026-12-30:** Stars: **523** · Forks: **17** · Open issues/PRs: **8** · Last commit: [2026-12-29](https://github.com/voice-cursor/open-voice-cursor/commit/79c28af33db205e584459e06ebed0f4e22886169) · Latest release: [v0.3.0](https://github.com/voice-cursor/open-voice-cursor/releases/tag/v0.3.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/voice-cursor/open-voice-cursor)
- Assessment (2026-12-30): **active** — opened on December 17, 2026, with 0.3.0 released. The documentation and items were reviewed; the app was not installed.

## Best practices
- **Scenario:** First try → **How to use:** Dictate one sentence into an empty TextEdit document and practice stopping with Esc.
- **Scenario:** Email → **How to use:** Do not leave the mail app open; have it write in a separate draft and send it yourself.
- **Scenario:** Cost → **How to use:** Compare the estimate in Tasks with real spending in the provider's dashboard.
- **Scenario:** Knowing permissions → **How to use:** See which two permissions were granted in System Settings after setup. Remove both when you stop using it; closing the icon does not take access back.
- **Scenario:** Command wording → **How to use:** Divide work: first "open the document", then "write the first paragraph" if the screen is right. In one long sentence it acts on the opening words.
- **Scenario:** Risky windows → **How to use:** Close mail, banking and cloud storage before a session. With no approval step, the best protection is keeping a dangerous button off the screen.
- **Scenario:** Coding agents → **How to use:** Ask only for status in the first week. Compare "which session is doing what?" with the real terminal, then start a small task if answers are right.
- **Scenario:** Reading records → **How to use:** Open Tasks after every trial and see its picture and returned command. This shows whether a wrong click came from speech, image or model.
- **Scenario:** Local model → **How to use:** Try Ollama only on reversible work such as "scroll down". Do not use it daily if it fails twice in five trials.

## Alternatives
- **benson** — If you want approval before risky actions.
- **opensky** — If you want a fully local option and approval for each click.
- **macOS Voice Control** — If predictable commands without AI are enough.
- **opendive** — If you want separate control modes such as Dry run that show a plan first.
- **Talon** — If you want voice control from rules you write rather than AI.

## Verdict summary
- ✅ **Use:** If you want to try fast voice control of a Mac on harmless tasks while watching it.
- ❌ **Skip:** If you need mandatory approval for email, payment or deletion, or screenshots cannot leave the device.
